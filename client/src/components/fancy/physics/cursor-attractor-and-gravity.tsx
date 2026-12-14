import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type ReactNode,
} from "react";
import Matter, {
  Bodies,
  Body,
  Engine,
  Events,
  Mouse,
  MouseConstraint,
  Query,
  World,
} from "matter-js";

type BodyType = "rectangle" | "circle";

interface GravityContextValue {
  registerElement: (
    id: string,
    element: HTMLElement,
    props: MatterBodyProps
  ) => void;
  unregisterElement: (id: string) => void;
}

const GravityContext = createContext<GravityContextValue | null>(null);

export interface GravityProps {
  children: ReactNode;
  gravity?: { x: number; y: number };
  resetOnResize?: boolean;
  grabCursor?: boolean;
  addTopWall?: boolean;
  autoStart?: boolean;
  attractorPoint?: { x: number | string; y: number | string };
  attractorStrength?: number;
  cursorStrength?: number;
  cursorFieldRadius?: number;
  /** Optional static collider box (in px or % of container) so orbs bounce off text */
  obstacleBox?: {
    x: number | string;
    y: number | string;
    width: number | string;
    height: number | string;
  } | null;
  /** Optional center basket capture zone (in px or % of container) */
  basketZone?: {
    x: number | string;
    y: number | string;
    radius: number;
  } | null;
  onBasketCapture?: (bodyId: string) => void;
  className?: string;
}

export interface GravityRef {
  start: () => void;
  stop: () => void;
  reset: () => void;
}

export interface MatterBodyProps {
  children: ReactNode;
  bodyId?: string;
  matterBodyOptions?: Matter.IChamferableBodyDefinition;
  isDraggable?: boolean;
  bodyType?: BodyType;
  x?: number | string;
  y?: number | string;
  angle?: number;
  className?: string;
}

function parseCoordinate(
  val: number | string | undefined,
  containerSize: number,
  fallbackRatio = 0.5
): number {
  if (typeof val === "number") return val;
  if (typeof val === "string") {
    const trimmed = val.trim();
    if (trimmed.endsWith("%")) {
      const pct = parseFloat(trimmed.slice(0, -1));
      if (!Number.isNaN(pct)) return (pct / 100) * containerSize;
    }
    const parsed = parseFloat(trimmed);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return containerSize * fallbackRatio;
}

export function MatterBody({
  children,
  bodyId,
  className = "",
  matterBodyOptions = {
    friction: 0.08,
    restitution: 0.55,
    frictionAir: 0.024,
  },
  bodyType = "circle",
  isDraggable = true,
  x = 0,
  y = 0,
  angle = 0,
}: MatterBodyProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const context = useContext(GravityContext);

  useEffect(() => {
    const el = elementRef.current;
    if (!el || !context) return;

    context.registerElement(id, el, {
      children,
      bodyId,
      matterBodyOptions,
      bodyType,
      isDraggable,
      x,
      y,
      angle,
      className,
    });

    return () => {
      context.unregisterElement(id);
    };
    // Register once on mount; physics updates happen directly via Matter.js
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, context]);

  return (
    <div
      ref={elementRef}
      className={`absolute top-0 left-0 select-none ${
        isDraggable ? "cursor-grab active:cursor-grabbing" : ""
      } ${className}`}
      style={{ willChange: "transform" }}
    >
      {children}
    </div>
  );
}

const Gravity = forwardRef<GravityRef, GravityProps>(function Gravity(
  {
    children,
    gravity = { x: 0, y: 0 },
    resetOnResize = true,
    grabCursor = true,
    addTopWall = true,
    autoStart = true,
    attractorPoint = { x: "50%", y: "50%" },
    attractorStrength = 0.0005,
    cursorStrength = -0.004,
    cursorFieldRadius = 180,
    obstacleBox = null,
    basketZone = null,
    onBasketCapture,
    className = "",
  },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const containerSizeRef = useRef<{ width: number; height: number }>({
    width: 800,
    height: 500,
  });
  const engineRef = useRef<Engine>(
    Engine.create({
      gravity,
      positionIterations: 8,
      velocityIterations: 6,
    })
  );
  const frameIdRef = useRef<number | null>(null);
  const runningRef = useRef<boolean>(false);
  const visibleRef = useRef<boolean>(true);
  const lastTimeRef = useRef<number>(0);
  const accumulatorRef = useRef<number>(0);

  const mouseConstraintRef = useRef<MouseConstraint | null>(null);
  const mousePosRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const attractorRef = useRef(attractorPoint);
  attractorRef.current = attractorPoint;

  const obstacleRef = useRef(obstacleBox);
  obstacleRef.current = obstacleBox;

  const basketZoneRef = useRef(basketZone);
  basketZoneRef.current = basketZone;

  const onBasketCaptureRef = useRef(onBasketCapture);
  onBasketCaptureRef.current = onBasketCapture;

  const strengthRef = useRef({
    attractorStrength,
    cursorStrength,
    cursorFieldRadius,
  });
  strengthRef.current = {
    attractorStrength,
    cursorStrength,
    cursorFieldRadius,
  };

  const bodiesMapRef = useRef<
    Map<
      string,
      {
        element: HTMLElement;
        body: Matter.Body;
        props: MatterBodyProps;
        width: number;
        height: number;
        seed: number;
      }
    >
  >(new Map());

  const seedCounterRef = useRef(0);

  const registerElement = useCallback(
    (id: string, element: HTMLElement, props: MatterBodyProps) => {
      const container = containerRef.current;
      if (!container) return;

      const width = element.offsetWidth || 44;
      const height = element.offsetHeight || 44;
      const rect = container.getBoundingClientRect();
      const cw = rect.width || 800;
      const ch = rect.height || 500;

      const x = parseCoordinate(props.x, cw, 0.5);
      const y = parseCoordinate(props.y, ch, 0.3);
      const angle = ((props.angle ?? 0) * Math.PI) / 180;

      const opts: Matter.IChamferableBodyDefinition = {
        friction: 0.4,
        restitution: 0.35,
        frictionAir: 0.035,
        angle,
        ...props.matterBodyOptions,
      };

      const body =
        props.bodyType === "rectangle"
          ? Bodies.rectangle(x, y, width, height, opts)
          : Bodies.circle(x, y, Math.max(width, height) / 2, opts);

      World.add(engineRef.current.world, body);
      seedCounterRef.current += 1;
      bodiesMapRef.current.set(id, {
        element,
        body,
        props,
        width,
        height,
        seed: seedCounterRef.current,
      });

      element.style.transform = `translate3d(${x - width / 2}px, ${
        y - height / 2
      }px, 0) rotate(${angle}rad)`;
    },
    []
  );

  const unregisterElement = useCallback((id: string) => {
    const entry = bodiesMapRef.current.get(id);
    if (!entry) return;
    World.remove(engineRef.current.world, entry.body);
    bodiesMapRef.current.delete(id);
  }, []);

  const tick = useCallback((now: number) => {
    if (!runningRef.current) return;

    const prev = lastTimeRef.current || now;
    const elapsed = Math.min(50, Math.max(0, now - prev));
    lastTimeRef.current = now;

    const FIXED_STEP = 1000 / 60;
    accumulatorRef.current += elapsed;
    let steps = 0;
    while (accumulatorRef.current >= FIXED_STEP && steps < 2) {
      Engine.update(engineRef.current, FIXED_STEP);
      accumulatorRef.current -= FIXED_STEP;
      steps += 1;
    }

    bodiesMapRef.current.forEach(({ element, body, width, height }) => {
      const x = body.position.x - width / 2;
      const y = body.position.y - height / 2;
      element.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
        1
      )}px, 0) rotate(${body.angle.toFixed(3)}rad)`;
    });

    frameIdRef.current = requestAnimationFrame(tick);
  }, []);

  const start = useCallback(() => {
    if (runningRef.current) return;
    runningRef.current = true;
    lastTimeRef.current = performance.now();
    frameIdRef.current = requestAnimationFrame(tick);
  }, [tick]);

  const stop = useCallback(() => {
    runningRef.current = false;
    if (frameIdRef.current !== null) {
      cancelAnimationFrame(frameIdRef.current);
      frameIdRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const { width: cw, height: ch } = container.getBoundingClientRect();

    bodiesMapRef.current.forEach(({ body, props }) => {
      const x = parseCoordinate(props.x, cw, 0.5);
      const y = parseCoordinate(props.y, ch, 0.3);
      Body.setPosition(body, { x, y });
      Body.setVelocity(body, { x: 0, y: 0 });
      Body.setAngularVelocity(body, 0);
      Body.setAngle(body, ((props.angle ?? 0) * Math.PI) / 180);
    });
  }, []);

  useImperativeHandle(ref, () => ({ start, stop, reset }), [
    start,
    stop,
    reset,
  ]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const engine = engineRef.current;
    engine.gravity.x = gravity.x;
    engine.gravity.y = gravity.y;

    let staticBodies: Matter.Body[] = [];

    const buildStaticColliders = () => {
      if (staticBodies.length > 0) {
        World.remove(engine.world, staticBodies);
      }
      const { width, height } = container.getBoundingClientRect();
      if (!width || !height) return;
      containerSizeRef.current = { width, height };

      const t = 120;
      const wallOpts: Matter.IChamferableBodyDefinition = {
        isStatic: true,
        restitution: 0.4,
        friction: 0.3,
      };

      const next: Matter.Body[] = [
        Bodies.rectangle(width / 2, height + t / 2, width + t * 2, t, wallOpts),
        Bodies.rectangle(-t / 2, height / 2, t, height + t * 2, wallOpts),
        Bodies.rectangle(
          width + t / 2,
          height / 2,
          t,
          height + t * 2,
          wallOpts
        ),
      ];
      if (addTopWall) {
        next.push(
          Bodies.rectangle(width / 2, -t / 2, width + t * 2, t, wallOpts)
        );
      }

      const obs = obstacleRef.current;
      if (obs) {
        const ox = parseCoordinate(obs.x, width, 0.75);
        const oy = parseCoordinate(obs.y, height, 0.5);
        const ow = parseCoordinate(obs.width, width, 0.3);
        const oh = parseCoordinate(obs.height, height, 0.5);
        next.push(Bodies.rectangle(ox, oy, ow, oh, wallOpts));
      }

      staticBodies = next;
      World.add(engine.world, staticBodies);
    };

    buildStaticColliders();

    if (grabCursor) {
      const mouse = Mouse.create(container);
      // Keep vertical page wheel scrolling working over the physics arena
      const wheelHandler = (mouse as unknown as { mousewheel: EventListener })
        .mousewheel;
      if (wheelHandler) {
        mouse.element.removeEventListener("wheel", wheelHandler);
        mouse.element.removeEventListener("DOMMouseScroll", wheelHandler);
      }

      const mc = MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.2,
          render: { visible: false },
        },
      });
      mouseConstraintRef.current = mc;
      World.add(engine.world, mc);
    }

    const onBeforeUpdate = () => {
      const { width: cw, height: ch } = containerSizeRef.current;
      if (!cw || !ch) return;

      const ax = parseCoordinate(attractorRef.current.x, cw, 0.5);
      const ay = parseCoordinate(attractorRef.current.y, ch, 0.5);
      const bZone = basketZoneRef.current;
      const bx = bZone ? parseCoordinate(bZone.x, cw, 0.5) : 0;
      const by = bZone ? parseCoordinate(bZone.y, ch, 0.5) : 0;
      const {
        attractorStrength: aStr,
        cursorStrength: cStr,
        cursorFieldRadius: cRad,
      } = strengthRef.current;
      const ptr = mousePosRef.current;
      const t = performance.now() * 0.0012;
      const MAX_SPEED = 14;

      bodiesMapRef.current.forEach(({ body, props, seed }) => {
        if (body.isStatic) return;

        // Clamp velocity to prevent tunneling or wall sticking
        const speed = Math.hypot(body.velocity.x, body.velocity.y);
        if (speed > MAX_SPEED) {
          const scale = MAX_SPEED / speed;
          Body.setVelocity(body, {
            x: body.velocity.x * scale,
            y: body.velocity.y * scale,
          });
        }

        // 1. Distance-proportional spring pull toward attractorPoint
        const adx = ax - body.position.x;
        const ady = ay - body.position.y;
        if (aStr !== 0) {
          Body.applyForce(body, body.position, {
            x: adx * aStr * 0.018 * body.mass,
            y: ady * aStr * 0.018 * body.mass,
          });
        }

        // 2. Subtle organic water-float micro-drift so the cluster stays alive
        Body.applyForce(body, body.position, {
          x: Math.cos(t + seed * 1.7) * 0.00004 * body.mass,
          y: Math.sin(t * 0.9 + seed * 2.3) * 0.00004 * body.mass,
        });

        // 3. Cursor repulsion / attraction field
        if (ptr.active && cStr !== 0 && cRad > 0) {
          const cdx = ptr.x - body.position.x;
          const cdy = ptr.y - body.position.y;
          const cdist = Math.hypot(cdx, cdy);
          if (cdist > 1 && cdist < cRad) {
            const falloff = 1 - cdist / cRad;
            const forceMag = cStr * falloff * 2.4 * body.mass;
            Body.applyForce(body, body.position, {
              x: (cdx / cdist) * forceMag,
              y: (cdy / cdist) * forceMag,
            });
          }
        }

        // 4. Center basket capture check (when repelled/dragged into basket)
        if (bZone && props.bodyId && (ptr.active || speed > 0.35)) {
          const bdist = Math.hypot(body.position.x - bx, body.position.y - by);
          if (bdist <= bZone.radius) {
            onBasketCaptureRef.current?.(props.bodyId);
          }
        }
      });
    };

    Events.on(engine, "beforeUpdate", onBeforeUpdate);

    const resizeObserver = new ResizeObserver(() => {
      buildStaticColliders();
      if (resetOnResize) {
        const { width: cw, height: ch } = container.getBoundingClientRect();
        bodiesMapRef.current.forEach(({ body }) => {
          const clampedX = Math.max(28, Math.min(cw - 28, body.position.x));
          const clampedY = Math.max(28, Math.min(ch - 28, body.position.y));
          if (clampedX !== body.position.x || clampedY !== body.position.y) {
            Body.setPosition(body, { x: clampedX, y: clampedY });
          }
        });
      }
    });
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        visibleRef.current = visible;
        if (autoStart) {
          if (visible) start();
          else stop();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    if (autoStart) {
      start();
    }

    return () => {
      stop();
      io.disconnect();
      resizeObserver.disconnect();
      Events.off(engine, "beforeUpdate", onBeforeUpdate);
      if (mouseConstraintRef.current) {
        World.remove(engine.world, mouseConstraintRef.current);
        mouseConstraintRef.current = null;
      }
      if (staticBodies.length > 0) {
        World.remove(engine.world, staticBodies);
      }
      World.clear(engine.world, false);
      Engine.clear(engine);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [addTopWall, grabCursor, resetOnResize, autoStart, start, stop]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mousePosRef.current = { x, y, active: true };

    const hits = Query.point(
      Array.from(bodiesMapRef.current.values()).map((v) => v.body),
      { x, y }
    );
    e.currentTarget.style.cursor =
      hits.length > 0 && grabCursor ? "grab" : "default";
  };

  const handlePointerLeave = () => {
    mousePosRef.current.active = false;
  };

  return (
    <GravityContext.Provider value={{ registerElement, unregisterElement }}>
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`overflow-hidden ${
          className.includes("absolute") ? "" : "relative"
        } ${className}`}
        style={{ touchAction: "pan-y" }}
      >
        {children}
      </div>
    </GravityContext.Provider>
  );
});

export default Gravity;
