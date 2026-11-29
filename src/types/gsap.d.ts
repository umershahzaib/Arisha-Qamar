declare module "gsap" {
  type TweenTarget = Element | Element[] | string | null;

  interface GSAPStatic {
    registerPlugin(...plugins: unknown[]): void;
    context(
      callback: () => void,
      scope?: Element | string,
    ): { revert(): void };
    from(target: TweenTarget, vars: Record<string, unknown>): void;
    fromTo(
      target: TweenTarget,
      fromVars: Record<string, unknown>,
      toVars: Record<string, unknown>,
    ): void;
    utils: {
      toArray<T = Element>(target: string | Element | Element[]): T[];
    };
  }

  const gsap: GSAPStatic;
  export default gsap;
}

declare module "gsap/ScrollTrigger" {
  export const ScrollTrigger: {
    [key: string]: unknown;
  };
}
