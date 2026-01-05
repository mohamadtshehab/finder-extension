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
/******/ 	return __webpack_require__(__webpack_require__.s = 62);
/******/ })
/************************************************************************/
/******/ ({

/***/ 13:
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
      s.src = chrome.extension.getURL('page.js');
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

/***/ 2:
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

/***/ 5:
/***/ (function(module, exports) {

;

/***/ }),

/***/ 6:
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

/***/ 62:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__indexers_window__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__messaging__ = __webpack_require__(8);
/**
 * Script that is run in normal page JS context to gain access to window
 *
 * This script gets injected onto the page by the `WindowIndexer`. It
 * instantiates an `OnPageWindowIndexer`, which is used to search the
 * window object. It communicates with the content script via the
 * the functions provided by the `messaging` module.
 */



const indexer = new __WEBPACK_IMPORTED_MODULE_0__indexers_window__["a" /* OnPageWindowIndexer */]();

const dispatch = ({ data, source }) => {
  try {
    const { payload, channel, andWait } = JSON.parse(data);
    const { fn, params } = payload;
    switch (fn) {
      case 'search':
        __WEBPACK_IMPORTED_MODULE_1__messaging__["b" /* reply */]({ results: indexer.search(params.query) }, source, channel);
        break;
      case 'goto':
        indexer.goto(params.result);
        break;
    }
  } catch (e) {
    console.log(data, source);
    console.error('Error in dispatch running window indexer: ', e);
  }
};

__WEBPACK_IMPORTED_MODULE_1__messaging__["a" /* registerListener */](dispatch);

/***/ }),

/***/ 7:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
const isFirefox = () => {
  // so scientific
  return window && window.mozInnerScreenX !== undefined || false;
};
/* harmony export (immutable) */ __webpack_exports__["a"] = isFirefox;


/***/ }),

/***/ 8:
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

/***/ })

/******/ });