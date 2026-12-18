// Wires up the interactive examples on the Examples page. It doesn't register
// auro-carousel: the page that loads it does (demo/examples.html imports
// index.min.js), so the docs site can load this with its own copy of the
// component. Call initExamples() after the examples are in the page.
// demo/api.js does the same and also registers the component; it stays until
// the old docs site, which imports it, is retired.
import { centerElementExample } from "../apiExamples/center-element";

export function initExamples(initCount) {
  // biome-ignore lint/style/noParameterAssign: legacy code, don't want to refactor right now
  initCount = initCount || 0;

  try {
    centerElementExample();
  } catch {
    if (initCount <= 20) {
      // setTimeout handles issue where content is sometimes loaded after the functions get called
      setTimeout(() => {
        initExamples(initCount + 1);
      }, 100);
    }
  }
}
