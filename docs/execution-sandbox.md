# Production Execution Sandbox Security Specification

## Security Principle
**Zero Unsafe Server Execution**: PythonLens never uses `eval`, `exec`, `child_process`, or shell execution inside the Next.js server environment.

## Secure Execution Provider Interface
Production deployment requires plugging in a secure code execution sandbox:

```typescript
export interface CodeExecutionProvider {
  execute(code: string): Promise<ExecutionStep[]>;
}
```

## Recommended Sandboxes for Production
1. **Pyodide / WebAssembly**: Runs Python code client-side inside the browser WebAssembly runtime.
2. **Isolated Docker / MicroVM Sandbox**: Uses isolated container environments (such as E2B, Modal, or AWS Lambda) with:
   - Resource CPU/RAM constraints
   - 3-second execution timeout limit
   - Network isolation (no outbound socket access)
   - Read-only ephemeral filesystem
