// @flow

export function startServer(server: net$Server, port: number) {
  // https://github.com/facebook/flow/issues/1684#issuecomment-222627634
  server.listen(port, '0.0.0.0', undefined, err => {
    if (err) throw err;
    console.log(`> Ready on http://0.0.0.0:${port}`);
  });
}
