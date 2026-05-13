export function logApiStep(message: string): void {
  if (process.env.DEBUG_API === 'true') {
    console.info(`[api-test] ${message}`);
  }
}
