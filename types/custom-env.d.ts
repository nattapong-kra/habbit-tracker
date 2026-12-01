declare module "custom-env" {
  interface CustomEnv {
    env(
      environment?: string | boolean,
      path?: string,
      defaultEnvFallback?: boolean,
    ): CustomEnv;
    config(options: Record<string, unknown>): CustomEnv;
    dotenvConfig(options: Record<string, unknown>): CustomEnv;
  }

  /** Load `.env`, or `.env.<environment>` when an environment name is given. */
  export function env(
    environment?: string | boolean,
    path?: string,
    defaultEnvFallback?: boolean,
  ): CustomEnv;
}
