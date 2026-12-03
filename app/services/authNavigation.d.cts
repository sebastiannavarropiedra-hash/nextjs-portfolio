export const DEFAULT_AUTH_RETURN_TO: string;

export function getSafeReturnTo(value: string | null | undefined): string;

export function createLoginHref(returnTo: string | null | undefined): string;

export function runNavbarAuthAction(options: {
  authenticated: boolean;
  pathname: string;
  push: (href: string) => void;
  replace: (href: string) => void;
  signOut: () => Promise<unknown>;
  refresh: () => void;
}): Promise<boolean>;