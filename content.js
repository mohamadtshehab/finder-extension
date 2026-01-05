/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, {
/******/ 				configurable: false,
/******/ 				enumerable: true,
/******/ 				get: getter
/******/ 			});
/******/ 		}
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 26);
/******/ })
/************************************************************************/
/******/ ([
/* 0 */,
/* 1 */,
/* 2 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/**
 * Constants
 *
 * FINDER_ID_ATTRIBUTE is an attribute we set on HTML elements found
 * by the indexers that look at DOM elements to make them easier
 * to return to when we call `goto`.
 *
 * HIGHLIGHT is the class we use to highlight a DOM element when we
 * `goto` it.
 *
 * LOWER and UPPER are just the characters a-z and A-Z, respectively.
 *
 * FIREFOX_WINDOW_PROPERTIES and CHROME_WINDOW_PROPERTIES contain the
 * built-in browser properties we ignore when indexing the window object
 *
 */
const FINDER_ID_ATTRIBUTE = 'data-vtntta-id';
/* harmony export (immutable) */ __webpack_exports__["b"] = FINDER_ID_ATTRIBUTE;


const HIGHLIGHT = 'vtntta-highlight-element';
/* harmony export (immutable) */ __webpack_exports__["d"] = HIGHLIGHT;


const LOWER = 'abcdefghijklmnopqrstuvwxyz';
/* harmony export (immutable) */ __webpack_exports__["e"] = LOWER;

const UPPER = LOWER.toUpperCase();
/* harmony export (immutable) */ __webpack_exports__["f"] = UPPER;


// extracted from https://localhost:8080 on firefox 57.0
const FIREFOX_WINDOW_PROPERTIES = ["close", "stop", "focus", "blur", "open", "alert", "confirm", "prompt", "print", "postMessage", "captureEvents", "releaseEvents", "getSelection", "getComputedStyle", "matchMedia", "moveTo", "moveBy", "resizeTo", "resizeBy", "scroll", "scrollTo", "scrollBy", "requestAnimationFrame", "cancelAnimationFrame", "getDefaultComputedStyle", "scrollByLines", "scrollByPages", "sizeToContent", "updateCommands", "find", "dump", "setResizable", "requestIdleCallback", "cancelIdleCallback", "btoa", "atob", "setTimeout", "clearTimeout", "setInterval", "clearInterval", "createImageBitmap", "fetch", "self", "name", "history", "locationbar", "menubar", "personalbar", "scrollbars", "statusbar", "toolbar", "status", "closed", "frames", "length", "opener", "parent", "frameElement", "navigator", "external", "applicationCache", "screen", "innerWidth", "innerHeight", "scrollX", "pageXOffset", "scrollY", "pageYOffset", "screenX", "screenY", "outerWidth", "outerHeight", "performance", "mozInnerScreenX", "mozInnerScreenY", "devicePixelRatio", "scrollMaxX", "scrollMaxY", "fullScreen", "mozPaintCount", "ondevicemotion", "ondeviceorientation", "onabsolutedeviceorientation", "ondeviceproximity", "onuserproximity", "ondevicelight", "sidebar", "crypto", "onabort", "onblur", "onfocus", "onauxclick", "oncanplay", "oncanplaythrough", "onchange", "onclick", "onclose", "oncontextmenu", "ondblclick", "ondrag", "ondragend", "ondragenter", "ondragexit", "ondragleave", "ondragover", "ondragstart", "ondrop", "ondurationchange", "onemptied", "onended", "oninput", "oninvalid", "onkeydown", "onkeypress", "onkeyup", "onload", "onloadeddata", "onloadedmetadata", "onloadend", "onloadstart", "onmousedown", "onmouseenter", "onmouseleave", "onmousemove", "onmouseout", "onmouseover", "onmouseup", "onwheel", "onpause", "onplay", "onplaying", "onprogress", "onratechange", "onreset", "onresize", "onscroll", "onseeked", "onseeking", "onselect", "onshow", "onstalled", "onsubmit", "onsuspend", "ontimeupdate", "onvolumechange", "onwaiting", "onselectstart", "ontoggle", "onmozfullscreenchange", "onmozfullscreenerror", "onanimationcancel", "onanimationend", "onanimationiteration", "onanimationstart", "ontransitioncancel", "ontransitionend", "ontransitionrun", "ontransitionstart", "onwebkitanimationend", "onwebkitanimationiteration", "onwebkitanimationstart", "onwebkittransitionend", "onerror", "speechSynthesis", "onafterprint", "onbeforeprint", "onbeforeunload", "onhashchange", "onlanguagechange", "onmessage", "onmessageerror", "onoffline", "ononline", "onpagehide", "onpageshow", "onpopstate", "onstorage", "onunload", "localStorage", "origin", "isSecureContext", "indexedDB", "caches", "sessionStorage", "window", "document", "location", "top", "addEventListener", "removeEventListener", "dispatchEvent"];
/* harmony export (immutable) */ __webpack_exports__["c"] = FIREFOX_WINDOW_PROPERTIES;


const CHROME_WINDOW_PROPERTIES = ["postMessage", "blur", "focus", "close", "frames", "self", "window", "parent", "opener", "top", "length", "closed", "location", "document", "origin", "name", "history", "locationbar", "menubar", "personalbar", "scrollbars", "statusbar", "toolbar", "status", "frameElement", "navigator", "applicationCache", "customElements", "external", "screen", "innerWidth", "innerHeight", "scrollX", "pageXOffset", "scrollY", "pageYOffset", "screenX", "screenY", "outerWidth", "outerHeight", "devicePixelRatio", "clientInformation", "screenLeft", "screenTop", "defaultStatus", "defaultstatus", "styleMedia", "onanimationend", "onanimationiteration", "onanimationstart", "onsearch", "ontransitionend", "onwebkitanimationend", "onwebkitanimationiteration", "onwebkitanimationstart", "onwebkittransitionend", "isSecureContext", "onabort", "onblur", "oncancel", "oncanplay", "oncanplaythrough", "onchange", "onclick", "onclose", "oncontextmenu", "oncuechange", "ondblclick", "ondrag", "ondragend", "ondragenter", "ondragleave", "ondragover", "ondragstart", "ondrop", "ondurationchange", "one...agehide", "onpageshow", "onpopstate", "onrejectionhandled", "onstorage", "onunhandledrejection", "onunload", "performance", "stop", "open", "alert", "confirm", "prompt", "print", "requestAnimationFrame", "cancelAnimationFrame", "requestIdleCallback", "cancelIdleCallback", "captureEvents", "releaseEvents", "getComputedStyle", "matchMedia", "moveTo", "moveBy", "resizeTo", "resizeBy", "getSelection", "find", "getMatchedCSSRules", "webkitRequestAnimationFrame", "webkitCancelAnimationFrame", "btoa", "atob", "setTimeout", "clearTimeout", "setInterval", "clearInterval", "createImageBitmap", "scroll", "scrollTo", "scrollBy", "onappinstalled", "onbeforeinstallprompt", "caches", "crypto", "ondevicemotion", "ondeviceorientation", "ondeviceorientationabsolute", "indexedDB", "webkitStorageInfo", "sessionStorage", "localStorage", "fetch", "onauxclick", "visualViewport", "speechSynthesis", "webkitRequestFileSystem", "webkitResolveLocalFileSystemURL", "openDatabase", "chrome", "TEMPORARY", "PERSISTENT", "addEventListener", "removeEventListener", "dispatchEvent"];
/* harmony export (immutable) */ __webpack_exports__["a"] = CHROME_WINDOW_PROPERTIES;


/***/ }),
/* 3 */,
/* 4 */,
/* 5 */
/***/ (function(module, exports) {

;

/***/ }),
/* 6 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return uuid4; });
const uuid4 = () => {
  let uuid = '';
  for (let ii = 0; ii < 32; ii += 1) {
    switch (ii) {
      case 8:
      case 20:
        uuid += '-';
        uuid += (Math.random() * 16 | 0).toString(16);
        break;
      case 12:
        uuid += '-';
        uuid += '4';
        break;
      case 16:
        uuid += '-';
        uuid += (Math.random() * 4 | 8).toString(16);
        break;
      default:
        uuid += (Math.random() * 16 | 0).toString(16);
    }
  }
  return uuid;
};



/***/ }),
/* 7 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
const isFirefox = () => {
  // so scientific
  return window && window.mozInnerScreenX !== undefined || false;
};
/* harmony export (immutable) */ __webpack_exports__["a"] = isFirefox;


/***/ }),
/* 8 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__uuid__ = __webpack_require__(6);
/**
 * Useful abstractions on top of window.postMessage and friends.
 *
 * These functions are used by our content script when it needs to
 * communicate with a script that has been injected on the page itself.
 * The module exports three functions:
 *
 * - send: Send a message to another iframe and optionally wait for
 *         a reply from the target window. A "channel" is created
 *         when you send a message; this is a unique identifier that
 *         the replying script will use to specify which message it is
 *         replying to. If the `andWait` parameter is true, a Promise is
 *         returned that resolves when the reply is received.
 * - reply: Allows scripts to respond to received messages.
 * - registerListener: Small wrapper around adding an event listener for
 *         'message' on `window`. Takes care of trying to parse a message
 *         for us as well as doing some very basic (and totally
 *         fallible!) checks to make sure the message came from our
 *         script.
 */


const US = 'vtntta';

const send = (message, target, andWait = true) => {
  const withMeta = {
    payload: message,
    channel: __WEBPACK_IMPORTED_MODULE_0__uuid__["a" /* uuid4 */](),
    andWait,
    us: US
  };
  const serialized = JSON.stringify(withMeta);
  if (andWait) {
    const responded = listenFor(withMeta.channel, target);
    target.postMessage(serialized, '*');
    return responded;
  } else {
    target.postMessage(serialized, '*');
    return Promise.resolve();
  }
};
/* harmony export (immutable) */ __webpack_exports__["c"] = send;


const reply = (message, target, channel) => {
  const withMeta = {
    payload: message,
    channel: channel,
    isReply: true,
    andWait: false,
    us: US
  };
  const serialized = JSON.stringify(withMeta);
  target.postMessage(serialized, '*');
};
/* harmony export (immutable) */ __webpack_exports__["b"] = reply;


/**
 * Meant to be used in lieu of window.addEventListener('message', ...)
 */
const registerListener = listener => {
  const wrapped = ({ data, source }) => {
    try {
      const parsed = JSON.parse(data);
      if (parsed && parsed.us === US) {
        listener({ data, source });
      }
    } catch (e) {
      // we will pick up noise here from normal iframe messaging
      // if you are debugging a specific problem with messaging,
      // add logging temporarily
    }
  };

  window.addEventListener('message', wrapped);
};
/* harmony export (immutable) */ __webpack_exports__["a"] = registerListener;


const listenFor = (pendingChannel, pendingSource) => {
  return new Promise((resolve, reject) => {
    const listener = ({ data, source }) => {
      try {
        const { channel, payload, isReply, us } = JSON.parse(data);
        if (isReply && channel === pendingChannel && source === pendingSource && us === US) {
          window.removeEventListener('message', listener);
          resolve(payload);
        }
      } catch (e) {}
    };
    window.addEventListener('message', listener);
  });
};

/***/ }),
/* 9 */,
/* 10 */,
/* 11 */,
/* 12 */,
/* 13 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__interfaces__ = __webpack_require__(5);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__interfaces___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_0__interfaces__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__constants__ = __webpack_require__(2);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__env__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__messaging__ = __webpack_require__(8);


/**
 * Contains classes responsible for searching the window object
 *
 * There are two classes that are exported by this module,
 * `WindowIndexer` and `OnPageWindowIndexer`. They are best thought of
 * as two parts of a single indexer that are split in half because
 * of restrictions imposed by the browser extension API.
 *
 * Content scripts (i.e. `content.js`) don't have access to a page's
 * `window` object. Likewise, random scripts executing on a page don't
 * have access to the `chrome.*` API that we use to communicate with
 * the extension UI itself.
 *
 * Therefore the "top" half of the window indexer, `WindowIndexer`,
 * exists in the content script and handles forwarding search results
 * from the bottom half to the UI and search queries from the UI
 * to the bottom half. The "bottom" half, `OnPageWindowIndexer`, gets
 * injected onto the page itself and handles the actual searching.
 *
 * The two halves communicate via `window.postMessage` as if they
 * were executing in different iframes.
 *
 * Because indexing every non-builtin property on the window could
 * potentially be quite an expensive operation, the on page indexer
 * only reindexes the page if it has been more than five seconds
 * since the last time it did so.
 *
 * The core logic of this module is in the unexported `index` function.
 * It does a breadth-first traversal of the non-builtin properties on
 * window. The only real trickiness here is that though we'd like
 * to treat this object as a tree rooted at `window`, it's actually
 * a directed graph that contains cycles which we must avoid.
 */






const index = () => {
  const toPathComponent = value => {
    return value && value.toString && value.toString() || `{${typeof value}}`;
  };

  const indexed = new Map();
  const visited = new Set((Object(__WEBPACK_IMPORTED_MODULE_2__env__["a" /* isFirefox */])() ? __WEBPACK_IMPORTED_MODULE_1__constants__["c" /* FIREFOX_WINDOW_PROPERTIES */] : __WEBPACK_IMPORTED_MODULE_1__constants__["a" /* CHROME_WINDOW_PROPERTIES */]).map(prop => window[prop]));
  visited.add(window);
  let numVisited = visited.size;
  const toVisit = Object.keys(window).filter(prop => !visited.has(window[prop])).map(prop => [window, prop, 'window']);
  const visit = (base, prop, currPath) => {
    numVisited += 1;
    let node;

    // TypeError: Illegal invocation can be thrown sometimes
    // when the base has lost context for some reason
    // ex: XMLHttpRequest['responseXML'] for example
    try {
      if (base instanceof Map) {
        node = base.get(prop);
      } else if (base instanceof Array || base instanceof Object) {
        node = base[prop];
      }
    } catch (e) {
      return;
    }
    const nodePath = `${currPath}.${toPathComponent(prop)}`;
    if (!indexed.has(nodePath)) {
      indexed.set(nodePath, node);
    } else {
      console.log(`WARN: nodePath ${nodePath} visited multiple times`);
    }
    if (!!node && !visited.has(node)) {
      let nodeProps = [];
      visited.add(node);
      if (node instanceof Function) {
        return;
      }

      // can't check the keys of weakmaps as not enumerable
      if (node instanceof Map) {
        nodeProps = Array.from(node.keys());
      } else if (node instanceof Array || node instanceof Object) {
        nodeProps = Object.keys(node);
      }
      [].push.apply(toVisit, nodeProps.map(nodeProp => [node, nodeProp, nodePath]));
    }
  };

  while (toVisit.length > 0) {
    visit(...toVisit.pop());
  }

  return indexed;
};

class WindowIndexer {

  constructor() {
    this.hasInjected = false;
    this.type = 'WINDOW';
  }

  inject() {
    return new Promise(resolve => {
      this.hasInjected = true;
      const s = document.createElement('script');
      s.src = chrome.runtime.getURL('page.js');
      document.body.appendChild(s);
      s.onload = () => {
        s.parentNode.removeChild(s);
        resolve(true);
      };
    });
  }

  search(query) {
    let p;
    if (!this.hasInjected) {
      p = this.inject();
    } else {
      p = Promise.resolve();
    }
    return p.then(() => {
      return __WEBPACK_IMPORTED_MODULE_3__messaging__["c" /* send */]({ fn: 'search', params: { query } }, window);
    }).then(resultObj => {
      return resultObj.results;
    }).catch(console.error);
  }

  goto(result) {
    __WEBPACK_IMPORTED_MODULE_3__messaging__["c" /* send */]({ fn: 'goto', params: { result } }, window);
  }
}
/* harmony export (immutable) */ __webpack_exports__["b"] = WindowIndexer;


class OnPageWindowIndexer {

  constructor(indexExpiration = 5000) {
    this.type = 'WINDOW';
    this.lastIndexed = new Date(0);
    this.indexExpiration = indexExpiration;
    this.index = new Map();
  }

  search(query) {
    const matchesPath = (path, q) => path.toLowerCase().includes(q);
    const matchesNode = (node, q) => ['string', 'number'].includes(typeof node) && node.toString().toLowerCase().includes(q);
    const expiration = new Date(this.lastIndexed.getTime() + this.indexExpiration);
    if (expiration.getTime() < new Date().getTime()) {
      this.index = index();
      this.lastIndexed = new Date();
    }
    const normedQuery = query.toLowerCase();
    const filteredResults = [...this.index.entries()].filter(([path, value]) => matchesPath(path, normedQuery) || matchesNode(value, normedQuery));

    const searchResults = filteredResults.map(([path, value]) => {
      let node;
      if (['string', 'number'].includes(typeof value)) {
        node = value.toString();
      } else if (value instanceof Array) {
        node = '[Array]';
      } else if (value instanceof Map) {
        node = '[Map]';
      } else if (value instanceof Set) {
        node = '[Set]';
      } else if (value instanceof Object) {
        node = '[Object]';
      }
      return {
        type: 'WINDOW',
        query,
        payload: {
          path,
          node
        }
      };
    });

    return searchResults;
  }

  goto(result) {
    if (this.index.size === 0) {
      this.index = index();
      this.lastIndexed = new Date();
    }
    if (this.index.has(result.payload.path)) {
      console.log(result.payload.path, ':');
      console.log(this.index.get(result.payload.path));
    } else {
      console.log(`WARN: path ${result.payload.path} not currently indexed`);
    }
  }
}
/* harmony export (immutable) */ __webpack_exports__["a"] = OnPageWindowIndexer;


/***/ }),
/* 14 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/**
 * Module that provides the search interface at core of the extension.
 * Exports two classes:
 *
 * - Client: The class to use to request a search be made and to
 *           handle the returned results
 * - Server: The class that does the searching on behalf of the
 *           client. Doesn't implement any searching behavior on its
 *           own; rather, it takes an array of Indexers which it
 *           delegates searches and gotos to.
 *
 * Both of the classes implement the same two methods: `search` and
 * `goto`. The former is pretty self explanatory; the latter is used
 * to respond to clicks on search results in the UI and implements
 * different behavior for different indexers (e.g. for element
 * search it scrolls to the element in question and flashes it green
 * several times, for window results it logs the object path and
 * whatever value it finds there.
 *
 * Server.search is a thin async wrapper around invocation of
 * the `search` method on all of the Indexer instances that resolves
 * when each of the `indexer.search` promises have resolved.
 *
 * The Server is instantiated in `content.js`; the `Client` is
 * instantiated in `SearchWidget.js`.
 */

class Client {
  search(query) {
    return new Promise(resolve => {
      const msg = { fn: 'search', params: { query } };
      chrome.tabs.query({ active: true, currentWindow: true }, tabs => chrome.tabs.sendMessage(tabs[0].id, msg, results => resolve(results)));
    });
  }

  goto(result) {
    const { type, payload } = result;
    const msg = { fn: 'goto', params: { result: { type, payload } } };
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => chrome.tabs.sendMessage(tabs[0].id, msg));
  }
}
/* harmony export (immutable) */ __webpack_exports__["a"] = Client;


class Server {
  constructor(indexers = []) {
    this.indexers = indexers;
  }

  search(query) {
    return Promise.all(this.indexers.map(indexer => indexer.search(query))).then(resultArrays => {
      const results = resultArrays.reduce((acc, resultArray) => {
        return acc.concat(resultArray);
      }, []);
      return results;
    });
  }

  goto(result) {
    for (let indexer of this.indexers) {
      if (indexer.type === result.type) {
        indexer.goto(result);
        break;
      }
    }
  }
}
/* harmony export (immutable) */ __webpack_exports__["b"] = Server;


/***/ }),
/* 15 */,
/* 16 */,
/* 17 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return flash; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return scrollTo; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__constants__ = __webpack_require__(2);


/**
 * Shared functions for working with DOM elements
 *
 * The `flash` function causes an element to be highlighted via flashing
 * background on the page.
 *
 * `scrollTo` scrolls the window to an element. Don't confuse it with
 * `window.scrollTo`.
 */



const flash = element => {
  element.classList.add(__WEBPACK_IMPORTED_MODULE_0__constants__["d" /* HIGHLIGHT */]);
  let highlighted = true;
  for (let timeoutMS = 200; timeoutMS <= 1000; timeoutMS += 200) {
    const toggle = highlighted ? () => element.classList.remove(__WEBPACK_IMPORTED_MODULE_0__constants__["d" /* HIGHLIGHT */]) : () => element.classList.add(__WEBPACK_IMPORTED_MODULE_0__constants__["d" /* HIGHLIGHT */]);
    setTimeout(toggle, timeoutMS);
    highlighted = !highlighted;
  }
};

const scrollTo = element => {
  // XXX https://bugzilla.mozilla.org/show_bug.cgi?id=1389274
  element.scrollIntoView();
  const position = element.getBoundingClientRect();
  if (position.y < 150) {
    window.scrollBy(0, position.y - 150);
  }
};



/***/ }),
/* 18 */,
/* 19 */,
/* 20 */,
/* 21 */,
/* 22 */,
/* 23 */,
/* 24 */,
/* 25 */,
/* 26 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__indexers_input__ = __webpack_require__(27);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__indexers_text__ = __webpack_require__(28);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__indexers_window__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__search__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__messaging__ = __webpack_require__(8);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__content_css__ = __webpack_require__(29);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__content_css___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5__content_css__);
/**
 * "Content script" entry point for the extension.
 *
 * Runs the search server and communicates with extension UI
 * via chrome.runtime.* API.
 */








const server = new __WEBPACK_IMPORTED_MODULE_3__search__["b" /* Server */]([new __WEBPACK_IMPORTED_MODULE_0__indexers_input__["a" /* default */](), new __WEBPACK_IMPORTED_MODULE_1__indexers_text__["a" /* default */](), new __WEBPACK_IMPORTED_MODULE_2__indexers_window__["b" /* WindowIndexer */]()]);

const dispatch = (msg, sender, callback) => {
  const { fn, params } = msg;
  switch (fn) {
    case 'search':
      server.search(params.query).then(results => callback(results));
      return true;
    case 'goto':
      server.goto(params.result);
      break;
  }
};

chrome.runtime.onMessage.addListener(dispatch);

/***/ }),
/* 27 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__interfaces__ = __webpack_require__(5);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__interfaces___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_0__interfaces__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__uuid__ = __webpack_require__(6);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__constants__ = __webpack_require__(2);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__elements__ = __webpack_require__(17);


/**
 * Exports an indexer that searches input elements by value
 *
 * This specific functionality is a subset of what a more general
 * attr/prop indexer would search but is much simpler to
 * implement. It gets us 80% of the benefit of the latter for
 * 20% of the effort.
 */







class InputIndexer {

  constructor() {
    this.type = 'INPUT';
  }

  search(query) {
    const normedQuery = query.toLowerCase();
    const results = [];
    const elements = Array.from(document.querySelectorAll('input,textarea'));
    elements.filter(element => element.value && element.value.toLowerCase().includes(normedQuery)).forEach(element => {
      let finderId;
      if (element.hasAttribute(__WEBPACK_IMPORTED_MODULE_2__constants__["b" /* FINDER_ID_ATTRIBUTE */])) {
        finderId = element.getAttribute(__WEBPACK_IMPORTED_MODULE_2__constants__["b" /* FINDER_ID_ATTRIBUTE */]);
      } else {
        finderId = __WEBPACK_IMPORTED_MODULE_1__uuid__["a" /* uuid4 */]();
        element.setAttribute(__WEBPACK_IMPORTED_MODULE_2__constants__["b" /* FINDER_ID_ATTRIBUTE */], finderId);
      }
      const tagName = element.tagName;
      const type = 'INPUT';
      const text = element.value;
      results.push({
        type,
        query,
        payload: {
          tagName,
          text,
          finderId
        }
      });
    });
    return results;
  }

  goto(result) {
    const { finderId } = result.payload;
    const element = document.querySelector(`[${__WEBPACK_IMPORTED_MODULE_2__constants__["b" /* FINDER_ID_ATTRIBUTE */]}="${finderId}"]`);
    if (element) {
      console.log(element);
      Object(__WEBPACK_IMPORTED_MODULE_3__elements__["b" /* scrollTo */])(element);
      Object(__WEBPACK_IMPORTED_MODULE_3__elements__["a" /* flash */])(element);
    }
  }
}
/* harmony export (immutable) */ __webpack_exports__["a"] = InputIndexer;


/***/ }),
/* 28 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__interfaces__ = __webpack_require__(5);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__interfaces___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_0__interfaces__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__uuid__ = __webpack_require__(6);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__constants__ = __webpack_require__(2);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__elements__ = __webpack_require__(17);


/**
 * Exports an indexer that searches for elements by text content
 *
 * The core trick here is using XPath queries (`document.evaluate`).
 * This is kind of an obscure browser interface (see
 * https://developer.mozilla.org/en-US/docs/Web/XPath for more details)
 * and because browsers only implement V1 of it we have to write
 * some pretty kind of gross queries to do case-insensitive search.
 *
 * Right now this will find text in script elements as well. In the
 * future, I'd like to split these results into their own indexer type
 * separate from normal on-page elements and their own minimizable
 * section of the UI.
 */







class TextIndexer {

  constructor() {
    this.type = 'TEXT';
  }

  search(query) {
    const normedQuery = query.toLowerCase();
    // fragile
    const splitQuery = normedQuery.match(/[^'"]+|['"]/g);
    const fragments = splitQuery.map(part => {
      if (part === "'") {
        return '"\'"';
      }
      if (part === '"') {
        return "'\"'";
      }
      return "'" + part + "'";
    });
    const escaped = fragments.length > 1 ? `concat(${fragments.join(",")})` : fragments[0];
    const results = [];
    // $FlowFixMe
    const rawResults = document.evaluate(`/html//text()[contains(translate(., '${__WEBPACK_IMPORTED_MODULE_2__constants__["f" /* UPPER */]}', '${__WEBPACK_IMPORTED_MODULE_2__constants__["e" /* LOWER */]}'), ${escaped})]`, document, null,
    // $FlowFixMe
    XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
    for (let i = 0; i < rawResults.snapshotLength; i++) {
      let finderId;
      const rawResult = rawResults.snapshotItem(i);
      const element = rawResult.parentElement;
      if (element.hasAttribute(__WEBPACK_IMPORTED_MODULE_2__constants__["b" /* FINDER_ID_ATTRIBUTE */])) {
        finderId = element.getAttribute(__WEBPACK_IMPORTED_MODULE_2__constants__["b" /* FINDER_ID_ATTRIBUTE */]);
      } else {
        finderId = __WEBPACK_IMPORTED_MODULE_1__uuid__["a" /* uuid4 */]();
        element.setAttribute(__WEBPACK_IMPORTED_MODULE_2__constants__["b" /* FINDER_ID_ATTRIBUTE */], finderId);
      }
      const tagName = element.tagName;
      const type = 'TEXT';
      const text = rawResult.textContent.trim();
      results.push({
        type,
        query,
        payload: {
          tagName,
          text,
          finderId
        }
      });
    }
    return results;
  }

  goto(result) {
    const { finderId } = result.payload;
    const element = document.querySelector(`[${__WEBPACK_IMPORTED_MODULE_2__constants__["b" /* FINDER_ID_ATTRIBUTE */]}="${finderId}"]`);
    if (element) {
      console.log(element);
      Object(__WEBPACK_IMPORTED_MODULE_3__elements__["b" /* scrollTo */])(element);
      Object(__WEBPACK_IMPORTED_MODULE_3__elements__["a" /* flash */])(element);
    }
  }
}
/* harmony export (immutable) */ __webpack_exports__["a"] = TextIndexer;


/***/ }),
/* 29 */
/***/ (function(module, exports, __webpack_require__) {

// style-loader: Adds some css to the DOM by adding a <style> tag

// load the styles
var content = __webpack_require__(30);
if(typeof content === 'string') content = [[module.i, content, '']];
// Prepare cssTransformation
var transform;

var options = {"hmr":true}
options.transform = transform
// add the styles to the DOM
var update = __webpack_require__(32)(content, options);
if(content.locals) module.exports = content.locals;
// Hot Module Replacement
if(false) {
	// When the styles change, update the <style> tags
	if(!content.locals) {
		module.hot.accept("!!../node_modules/css-loader/index.js!./content.css", function() {
			var newContent = require("!!../node_modules/css-loader/index.js!./content.css");
			if(typeof newContent === 'string') newContent = [[module.id, newContent, '']];
			update(newContent);
		});
	}
	// When the module is disposed, remove the <style> tags
	module.hot.dispose(function() { update(); });
}

/***/ }),
/* 30 */
/***/ (function(module, exports, __webpack_require__) {

exports = module.exports = __webpack_require__(31)(undefined);
// imports


// module
exports.push([module.i, ".vtntta-highlight-element {\n  background-color: #7fd87f;\n  transition: background-color .2s ease;\n}\n", ""]);

// exports


/***/ }),
/* 31 */
/***/ (function(module, exports) {

/*
	MIT License http://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/
// css base code, injected by the css-loader
module.exports = function(useSourceMap) {
	var list = [];

	// return the list of modules as css string
	list.toString = function toString() {
		return this.map(function (item) {
			var content = cssWithMappingToString(item, useSourceMap);
			if(item[2]) {
				return "@media " + item[2] + "{" + content + "}";
			} else {
				return content;
			}
		}).join("");
	};

	// import a list of modules into the list
	list.i = function(modules, mediaQuery) {
		if(typeof modules === "string")
			modules = [[null, modules, ""]];
		var alreadyImportedModules = {};
		for(var i = 0; i < this.length; i++) {
			var id = this[i][0];
			if(typeof id === "number")
				alreadyImportedModules[id] = true;
		}
		for(i = 0; i < modules.length; i++) {
			var item = modules[i];
			// skip already imported module
			// this implementation is not 100% perfect for weird media query combinations
			//  when a module is imported multiple times with different media queries.
			//  I hope this will never occur (Hey this way we have smaller bundles)
			if(typeof item[0] !== "number" || !alreadyImportedModules[item[0]]) {
				if(mediaQuery && !item[2]) {
					item[2] = mediaQuery;
				} else if(mediaQuery) {
					item[2] = "(" + item[2] + ") and (" + mediaQuery + ")";
				}
				list.push(item);
			}
		}
	};
	return list;
};

function cssWithMappingToString(item, useSourceMap) {
	var content = item[1] || '';
	var cssMapping = item[3];
	if (!cssMapping) {
		return content;
	}

	if (useSourceMap && typeof btoa === 'function') {
		var sourceMapping = toComment(cssMapping);
		var sourceURLs = cssMapping.sources.map(function (source) {
			return '/*# sourceURL=' + cssMapping.sourceRoot + source + ' */'
		});

		return [content].concat(sourceURLs).concat([sourceMapping]).join('\n');
	}

	return [content].join('\n');
}

// Adapted from convert-source-map (MIT)
function toComment(sourceMap) {
	// eslint-disable-next-line no-undef
	var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap))));
	var data = 'sourceMappingURL=data:application/json;charset=utf-8;base64,' + base64;

	return '/*# ' + data + ' */';
}


/***/ }),
/* 32 */
/***/ (function(module, exports, __webpack_require__) {

/*
	MIT License http://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

var stylesInDom = {};

var	memoize = function (fn) {
	var memo;

	return function () {
		if (typeof memo === "undefined") memo = fn.apply(this, arguments);
		return memo;
	};
};

var isOldIE = memoize(function () {
	// Test for IE <= 9 as proposed by Browserhacks
	// @see http://browserhacks.com/#hack-e71d8692f65334173fee715c222cb805
	// Tests for existence of standard globals is to allow style-loader
	// to operate correctly into non-standard environments
	// @see https://github.com/webpack-contrib/style-loader/issues/177
	return window && document && document.all && !window.atob;
});

var getElement = (function (fn) {
	var memo = {};

	return function(selector) {
		if (typeof memo[selector] === "undefined") {
			var styleTarget = fn.call(this, selector);
			// Special case to return head of iframe instead of iframe itself
			if (styleTarget instanceof window.HTMLIFrameElement) {
				try {
					// This will throw an exception if access to iframe is blocked
					// due to cross-origin restrictions
					styleTarget = styleTarget.contentDocument.head;
				} catch(e) {
					styleTarget = null;
				}
			}
			memo[selector] = styleTarget;
		}
		return memo[selector]
	};
})(function (target) {
	return document.querySelector(target)
});

var singleton = null;
var	singletonCounter = 0;
var	stylesInsertedAtTop = [];

var	fixUrls = __webpack_require__(33);

module.exports = function(list, options) {
	if (typeof DEBUG !== "undefined" && DEBUG) {
		if (typeof document !== "object") throw new Error("The style-loader cannot be used in a non-browser environment");
	}

	options = options || {};

	options.attrs = typeof options.attrs === "object" ? options.attrs : {};

	// Force single-tag solution on IE6-9, which has a hard limit on the # of <style>
	// tags it will allow on a page
	if (!options.singleton) options.singleton = isOldIE();

	// By default, add <style> tags to the <head> element
	if (!options.insertInto) options.insertInto = "head";

	// By default, add <style> tags to the bottom of the target
	if (!options.insertAt) options.insertAt = "bottom";

	var styles = listToStyles(list, options);

	addStylesToDom(styles, options);

	return function update (newList) {
		var mayRemove = [];

		for (var i = 0; i < styles.length; i++) {
			var item = styles[i];
			var domStyle = stylesInDom[item.id];

			domStyle.refs--;
			mayRemove.push(domStyle);
		}

		if(newList) {
			var newStyles = listToStyles(newList, options);
			addStylesToDom(newStyles, options);
		}

		for (var i = 0; i < mayRemove.length; i++) {
			var domStyle = mayRemove[i];

			if(domStyle.refs === 0) {
				for (var j = 0; j < domStyle.parts.length; j++) domStyle.parts[j]();

				delete stylesInDom[domStyle.id];
			}
		}
	};
};

function addStylesToDom (styles, options) {
	for (var i = 0; i < styles.length; i++) {
		var item = styles[i];
		var domStyle = stylesInDom[item.id];

		if(domStyle) {
			domStyle.refs++;

			for(var j = 0; j < domStyle.parts.length; j++) {
				domStyle.parts[j](item.parts[j]);
			}

			for(; j < item.parts.length; j++) {
				domStyle.parts.push(addStyle(item.parts[j], options));
			}
		} else {
			var parts = [];

			for(var j = 0; j < item.parts.length; j++) {
				parts.push(addStyle(item.parts[j], options));
			}

			stylesInDom[item.id] = {id: item.id, refs: 1, parts: parts};
		}
	}
}

function listToStyles (list, options) {
	var styles = [];
	var newStyles = {};

	for (var i = 0; i < list.length; i++) {
		var item = list[i];
		var id = options.base ? item[0] + options.base : item[0];
		var css = item[1];
		var media = item[2];
		var sourceMap = item[3];
		var part = {css: css, media: media, sourceMap: sourceMap};

		if(!newStyles[id]) styles.push(newStyles[id] = {id: id, parts: [part]});
		else newStyles[id].parts.push(part);
	}

	return styles;
}

function insertStyleElement (options, style) {
	var target = getElement(options.insertInto)

	if (!target) {
		throw new Error("Couldn't find a style target. This probably means that the value for the 'insertInto' parameter is invalid.");
	}

	var lastStyleElementInsertedAtTop = stylesInsertedAtTop[stylesInsertedAtTop.length - 1];

	if (options.insertAt === "top") {
		if (!lastStyleElementInsertedAtTop) {
			target.insertBefore(style, target.firstChild);
		} else if (lastStyleElementInsertedAtTop.nextSibling) {
			target.insertBefore(style, lastStyleElementInsertedAtTop.nextSibling);
		} else {
			target.appendChild(style);
		}
		stylesInsertedAtTop.push(style);
	} else if (options.insertAt === "bottom") {
		target.appendChild(style);
	} else if (typeof options.insertAt === "object" && options.insertAt.before) {
		var nextSibling = getElement(options.insertInto + " " + options.insertAt.before);
		target.insertBefore(style, nextSibling);
	} else {
		throw new Error("[Style Loader]\n\n Invalid value for parameter 'insertAt' ('options.insertAt') found.\n Must be 'top', 'bottom', or Object.\n (https://github.com/webpack-contrib/style-loader#insertat)\n");
	}
}

function removeStyleElement (style) {
	if (style.parentNode === null) return false;
	style.parentNode.removeChild(style);

	var idx = stylesInsertedAtTop.indexOf(style);
	if(idx >= 0) {
		stylesInsertedAtTop.splice(idx, 1);
	}
}

function createStyleElement (options) {
	var style = document.createElement("style");

	options.attrs.type = "text/css";

	addAttrs(style, options.attrs);
	insertStyleElement(options, style);

	return style;
}

function createLinkElement (options) {
	var link = document.createElement("link");

	options.attrs.type = "text/css";
	options.attrs.rel = "stylesheet";

	addAttrs(link, options.attrs);
	insertStyleElement(options, link);

	return link;
}

function addAttrs (el, attrs) {
	Object.keys(attrs).forEach(function (key) {
		el.setAttribute(key, attrs[key]);
	});
}

function addStyle (obj, options) {
	var style, update, remove, result;

	// If a transform function was defined, run it on the css
	if (options.transform && obj.css) {
	    result = options.transform(obj.css);

	    if (result) {
	    	// If transform returns a value, use that instead of the original css.
	    	// This allows running runtime transformations on the css.
	    	obj.css = result;
	    } else {
	    	// If the transform function returns a falsy value, don't add this css.
	    	// This allows conditional loading of css
	    	return function() {
	    		// noop
	    	};
	    }
	}

	if (options.singleton) {
		var styleIndex = singletonCounter++;

		style = singleton || (singleton = createStyleElement(options));

		update = applyToSingletonTag.bind(null, style, styleIndex, false);
		remove = applyToSingletonTag.bind(null, style, styleIndex, true);

	} else if (
		obj.sourceMap &&
		typeof URL === "function" &&
		typeof URL.createObjectURL === "function" &&
		typeof URL.revokeObjectURL === "function" &&
		typeof Blob === "function" &&
		typeof btoa === "function"
	) {
		style = createLinkElement(options);
		update = updateLink.bind(null, style, options);
		remove = function () {
			removeStyleElement(style);

			if(style.href) URL.revokeObjectURL(style.href);
		};
	} else {
		style = createStyleElement(options);
		update = applyToTag.bind(null, style);
		remove = function () {
			removeStyleElement(style);
		};
	}

	update(obj);

	return function updateStyle (newObj) {
		if (newObj) {
			if (
				newObj.css === obj.css &&
				newObj.media === obj.media &&
				newObj.sourceMap === obj.sourceMap
			) {
				return;
			}

			update(obj = newObj);
		} else {
			remove();
		}
	};
}

var replaceText = (function () {
	var textStore = [];

	return function (index, replacement) {
		textStore[index] = replacement;

		return textStore.filter(Boolean).join('\n');
	};
})();

function applyToSingletonTag (style, index, remove, obj) {
	var css = remove ? "" : obj.css;

	if (style.styleSheet) {
		style.styleSheet.cssText = replaceText(index, css);
	} else {
		var cssNode = document.createTextNode(css);
		var childNodes = style.childNodes;

		if (childNodes[index]) style.removeChild(childNodes[index]);

		if (childNodes.length) {
			style.insertBefore(cssNode, childNodes[index]);
		} else {
			style.appendChild(cssNode);
		}
	}
}

function applyToTag (style, obj) {
	var css = obj.css;
	var media = obj.media;

	if(media) {
		style.setAttribute("media", media)
	}

	if(style.styleSheet) {
		style.styleSheet.cssText = css;
	} else {
		while(style.firstChild) {
			style.removeChild(style.firstChild);
		}

		style.appendChild(document.createTextNode(css));
	}
}

function updateLink (link, options, obj) {
	var css = obj.css;
	var sourceMap = obj.sourceMap;

	/*
		If convertToAbsoluteUrls isn't defined, but sourcemaps are enabled
		and there is no publicPath defined then lets turn convertToAbsoluteUrls
		on by default.  Otherwise default to the convertToAbsoluteUrls option
		directly
	*/
	var autoFixUrls = options.convertToAbsoluteUrls === undefined && sourceMap;

	if (options.convertToAbsoluteUrls || autoFixUrls) {
		css = fixUrls(css);
	}

	if (sourceMap) {
		// http://stackoverflow.com/a/26603875
		css += "\n/*# sourceMappingURL=data:application/json;base64," + btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))) + " */";
	}

	var blob = new Blob([css], { type: "text/css" });

	var oldSrc = link.href;

	link.href = URL.createObjectURL(blob);

	if(oldSrc) URL.revokeObjectURL(oldSrc);
}


/***/ }),
/* 33 */
/***/ (function(module, exports) {


/**
 * When source maps are enabled, `style-loader` uses a link element with a data-uri to
 * embed the css on the page. This breaks all relative urls because now they are relative to a
 * bundle instead of the current page.
 *
 * One solution is to only use full urls, but that may be impossible.
 *
 * Instead, this function "fixes" the relative urls to be absolute according to the current page location.
 *
 * A rudimentary test suite is located at `test/fixUrls.js` and can be run via the `npm test` command.
 *
 */

module.exports = function (css) {
  // get current location
  var location = typeof window !== "undefined" && window.location;

  if (!location) {
    throw new Error("fixUrls requires window.location");
  }

	// blank or null?
	if (!css || typeof css !== "string") {
	  return css;
  }

  var baseUrl = location.protocol + "//" + location.host;
  var currentDir = baseUrl + location.pathname.replace(/\/[^\/]*$/, "/");

	// convert each url(...)
	/*
	This regular expression is just a way to recursively match brackets within
	a string.

	 /url\s*\(  = Match on the word "url" with any whitespace after it and then a parens
	   (  = Start a capturing group
	     (?:  = Start a non-capturing group
	         [^)(]  = Match anything that isn't a parentheses
	         |  = OR
	         \(  = Match a start parentheses
	             (?:  = Start another non-capturing groups
	                 [^)(]+  = Match anything that isn't a parentheses
	                 |  = OR
	                 \(  = Match a start parentheses
	                     [^)(]*  = Match anything that isn't a parentheses
	                 \)  = Match a end parentheses
	             )  = End Group
              *\) = Match anything and then a close parens
          )  = Close non-capturing group
          *  = Match anything
       )  = Close capturing group
	 \)  = Match a close parens

	 /gi  = Get all matches, not the first.  Be case insensitive.
	 */
	var fixedCss = css.replace(/url\s*\(((?:[^)(]|\((?:[^)(]+|\([^)(]*\))*\))*)\)/gi, function(fullMatch, origUrl) {
		// strip quotes (if they exist)
		var unquotedOrigUrl = origUrl
			.trim()
			.replace(/^"(.*)"$/, function(o, $1){ return $1; })
			.replace(/^'(.*)'$/, function(o, $1){ return $1; });

		// already a full url? no change
		if (/^(#|data:|http:\/\/|https:\/\/|file:\/\/\/)/i.test(unquotedOrigUrl)) {
		  return fullMatch;
		}

		// convert the url to a full url
		var newUrl;

		if (unquotedOrigUrl.indexOf("//") === 0) {
		  	//TODO: should we add protocol?
			newUrl = unquotedOrigUrl;
		} else if (unquotedOrigUrl.indexOf("/") === 0) {
			// path should be relative to the base url
			newUrl = baseUrl + unquotedOrigUrl; // already starts with '/'
		} else {
			// path should be relative to current directory
			newUrl = currentDir + unquotedOrigUrl.replace(/^\.\//, ""); // Strip leading './'
		}

		// send back the fixed url(...)
		return "url(" + JSON.stringify(newUrl) + ")";
	});

	// send back the fixed css
	return fixedCss;
};


/***/ })
/******/ ]);