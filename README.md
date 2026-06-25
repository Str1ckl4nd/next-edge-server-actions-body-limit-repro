# Next.js Edge Server Actions body limit reproduction

This minimal app compares the same multipart Server Action form under the Node and Edge runtimes with `experimental.serverActions.bodySizeLimit` set to `2mb`.

## Reproduce

```bash
npm install
npm run make-payload
npm run dev
```

Then:

1. Open `http://localhost:3000/node`.
2. Upload the generated `payload.bin` file and submit the form.
3. Open `http://localhost:3000/edge`.
4. Upload the same `payload.bin` file and submit the form.

Expected: both runtimes reject the 3 MiB upload because the Server Actions body limit is `2mb`.

Observed: the Node runtime rejects the request with `Body exceeded 2mb limit.`, while the Edge runtime accepts the same upload and logs `File name: payload.bin size: 3145728`.
