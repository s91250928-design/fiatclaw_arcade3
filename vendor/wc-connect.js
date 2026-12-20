var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn3, res) => function __init() {
  return fn3 && (res = (0, fn3[__getOwnPropNames(fn3)[0]])(fn3 = 0)), res;
};
var __commonJS = (cb, mod2) => function __require() {
  return mod2 || (0, cb[__getOwnPropNames(cb)[0]])((mod2 = { exports: {} }).exports, mod2), mod2.exports;
};
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to4, from3, except, desc) => {
  if (from3 && typeof from3 === "object" || typeof from3 === "function") {
    for (let key of __getOwnPropNames(from3))
      if (!__hasOwnProp.call(to4, key) && key !== except)
        __defProp(to4, key, { get: () => from3[key], enumerable: !(desc = __getOwnPropDesc(from3, key)) || desc.enumerable });
  }
  return to4;
};
var __reExport = (target, mod2, secondTarget) => (__copyProps(target, mod2, "default"), secondTarget && __copyProps(secondTarget, mod2, "default"));
var __toESM = (mod2, isNodeMode, target) => (target = mod2 != null ? __create(__getProtoOf(mod2)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod2 || !mod2.__esModule ? __defProp(target, "default", { value: mod2, enumerable: true }) : target,
  mod2
));
var __toCommonJS = (mod2) => __copyProps(__defProp({}, "__esModule", { value: true }), mod2);

// node_modules/events/events.js
var require_events = __commonJS({
  "node_modules/events/events.js"(exports, module) {
    "use strict";
    var R4 = typeof Reflect === "object" ? Reflect : null;
    var ReflectApply = R4 && typeof R4.apply === "function" ? R4.apply : function ReflectApply2(target, receiver, args) {
      return Function.prototype.apply.call(target, receiver, args);
    };
    var ReflectOwnKeys;
    if (R4 && typeof R4.ownKeys === "function") {
      ReflectOwnKeys = R4.ownKeys;
    } else if (Object.getOwnPropertySymbols) {
      ReflectOwnKeys = function ReflectOwnKeys2(target) {
        return Object.getOwnPropertyNames(target).concat(Object.getOwnPropertySymbols(target));
      };
    } else {
      ReflectOwnKeys = function ReflectOwnKeys2(target) {
        return Object.getOwnPropertyNames(target);
      };
    }
    function ProcessEmitWarning(warning2) {
      if (console && console.warn) console.warn(warning2);
    }
    var NumberIsNaN = Number.isNaN || function NumberIsNaN2(value) {
      return value !== value;
    };
    function EventEmitter() {
      EventEmitter.init.call(this);
    }
    module.exports = EventEmitter;
    module.exports.once = once;
    EventEmitter.EventEmitter = EventEmitter;
    EventEmitter.prototype._events = void 0;
    EventEmitter.prototype._eventsCount = 0;
    EventEmitter.prototype._maxListeners = void 0;
    var defaultMaxListeners = 10;
    function checkListener(listener) {
      if (typeof listener !== "function") {
        throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof listener);
      }
    }
    Object.defineProperty(EventEmitter, "defaultMaxListeners", {
      enumerable: true,
      get: function() {
        return defaultMaxListeners;
      },
      set: function(arg) {
        if (typeof arg !== "number" || arg < 0 || NumberIsNaN(arg)) {
          throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + arg + ".");
        }
        defaultMaxListeners = arg;
      }
    });
    EventEmitter.init = function() {
      if (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) {
        this._events = /* @__PURE__ */ Object.create(null);
        this._eventsCount = 0;
      }
      this._maxListeners = this._maxListeners || void 0;
    };
    EventEmitter.prototype.setMaxListeners = function setMaxListeners(n11) {
      if (typeof n11 !== "number" || n11 < 0 || NumberIsNaN(n11)) {
        throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + n11 + ".");
      }
      this._maxListeners = n11;
      return this;
    };
    function _getMaxListeners(that) {
      if (that._maxListeners === void 0)
        return EventEmitter.defaultMaxListeners;
      return that._maxListeners;
    }
    EventEmitter.prototype.getMaxListeners = function getMaxListeners() {
      return _getMaxListeners(this);
    };
    EventEmitter.prototype.emit = function emit(type) {
      var args = [];
      for (var i8 = 1; i8 < arguments.length; i8++) args.push(arguments[i8]);
      var doError = type === "error";
      var events = this._events;
      if (events !== void 0)
        doError = doError && events.error === void 0;
      else if (!doError)
        return false;
      if (doError) {
        var er4;
        if (args.length > 0)
          er4 = args[0];
        if (er4 instanceof Error) {
          throw er4;
        }
        var err = new Error("Unhandled error." + (er4 ? " (" + er4.message + ")" : ""));
        err.context = er4;
        throw err;
      }
      var handler = events[type];
      if (handler === void 0)
        return false;
      if (typeof handler === "function") {
        ReflectApply(handler, this, args);
      } else {
        var len = handler.length;
        var listeners = arrayClone(handler, len);
        for (var i8 = 0; i8 < len; ++i8)
          ReflectApply(listeners[i8], this, args);
      }
      return true;
    };
    function _addListener(target, type, listener, prepend) {
      var m4;
      var events;
      var existing;
      checkListener(listener);
      events = target._events;
      if (events === void 0) {
        events = target._events = /* @__PURE__ */ Object.create(null);
        target._eventsCount = 0;
      } else {
        if (events.newListener !== void 0) {
          target.emit(
            "newListener",
            type,
            listener.listener ? listener.listener : listener
          );
          events = target._events;
        }
        existing = events[type];
      }
      if (existing === void 0) {
        existing = events[type] = listener;
        ++target._eventsCount;
      } else {
        if (typeof existing === "function") {
          existing = events[type] = prepend ? [listener, existing] : [existing, listener];
        } else if (prepend) {
          existing.unshift(listener);
        } else {
          existing.push(listener);
        }
        m4 = _getMaxListeners(target);
        if (m4 > 0 && existing.length > m4 && !existing.warned) {
          existing.warned = true;
          var w5 = new Error("Possible EventEmitter memory leak detected. " + existing.length + " " + String(type) + " listeners added. Use emitter.setMaxListeners() to increase limit");
          w5.name = "MaxListenersExceededWarning";
          w5.emitter = target;
          w5.type = type;
          w5.count = existing.length;
          ProcessEmitWarning(w5);
        }
      }
      return target;
    }
    EventEmitter.prototype.addListener = function addListener(type, listener) {
      return _addListener(this, type, listener, false);
    };
    EventEmitter.prototype.on = EventEmitter.prototype.addListener;
    EventEmitter.prototype.prependListener = function prependListener(type, listener) {
      return _addListener(this, type, listener, true);
    };
    function onceWrapper() {
      if (!this.fired) {
        this.target.removeListener(this.type, this.wrapFn);
        this.fired = true;
        if (arguments.length === 0)
          return this.listener.call(this.target);
        return this.listener.apply(this.target, arguments);
      }
    }
    function _onceWrap(target, type, listener) {
      var state2 = { fired: false, wrapFn: void 0, target, type, listener };
      var wrapped = onceWrapper.bind(state2);
      wrapped.listener = listener;
      state2.wrapFn = wrapped;
      return wrapped;
    }
    EventEmitter.prototype.once = function once2(type, listener) {
      checkListener(listener);
      this.on(type, _onceWrap(this, type, listener));
      return this;
    };
    EventEmitter.prototype.prependOnceListener = function prependOnceListener(type, listener) {
      checkListener(listener);
      this.prependListener(type, _onceWrap(this, type, listener));
      return this;
    };
    EventEmitter.prototype.removeListener = function removeListener(type, listener) {
      var list, events, position, i8, originalListener;
      checkListener(listener);
      events = this._events;
      if (events === void 0)
        return this;
      list = events[type];
      if (list === void 0)
        return this;
      if (list === listener || list.listener === listener) {
        if (--this._eventsCount === 0)
          this._events = /* @__PURE__ */ Object.create(null);
        else {
          delete events[type];
          if (events.removeListener)
            this.emit("removeListener", type, list.listener || listener);
        }
      } else if (typeof list !== "function") {
        position = -1;
        for (i8 = list.length - 1; i8 >= 0; i8--) {
          if (list[i8] === listener || list[i8].listener === listener) {
            originalListener = list[i8].listener;
            position = i8;
            break;
          }
        }
        if (position < 0)
          return this;
        if (position === 0)
          list.shift();
        else {
          spliceOne(list, position);
        }
        if (list.length === 1)
          events[type] = list[0];
        if (events.removeListener !== void 0)
          this.emit("removeListener", type, originalListener || listener);
      }
      return this;
    };
    EventEmitter.prototype.off = EventEmitter.prototype.removeListener;
    EventEmitter.prototype.removeAllListeners = function removeAllListeners(type) {
      var listeners, events, i8;
      events = this._events;
      if (events === void 0)
        return this;
      if (events.removeListener === void 0) {
        if (arguments.length === 0) {
          this._events = /* @__PURE__ */ Object.create(null);
          this._eventsCount = 0;
        } else if (events[type] !== void 0) {
          if (--this._eventsCount === 0)
            this._events = /* @__PURE__ */ Object.create(null);
          else
            delete events[type];
        }
        return this;
      }
      if (arguments.length === 0) {
        var keys2 = Object.keys(events);
        var key;
        for (i8 = 0; i8 < keys2.length; ++i8) {
          key = keys2[i8];
          if (key === "removeListener") continue;
          this.removeAllListeners(key);
        }
        this.removeAllListeners("removeListener");
        this._events = /* @__PURE__ */ Object.create(null);
        this._eventsCount = 0;
        return this;
      }
      listeners = events[type];
      if (typeof listeners === "function") {
        this.removeListener(type, listeners);
      } else if (listeners !== void 0) {
        for (i8 = listeners.length - 1; i8 >= 0; i8--) {
          this.removeListener(type, listeners[i8]);
        }
      }
      return this;
    };
    function _listeners(target, type, unwrap) {
      var events = target._events;
      if (events === void 0)
        return [];
      var evlistener = events[type];
      if (evlistener === void 0)
        return [];
      if (typeof evlistener === "function")
        return unwrap ? [evlistener.listener || evlistener] : [evlistener];
      return unwrap ? unwrapListeners(evlistener) : arrayClone(evlistener, evlistener.length);
    }
    EventEmitter.prototype.listeners = function listeners(type) {
      return _listeners(this, type, true);
    };
    EventEmitter.prototype.rawListeners = function rawListeners(type) {
      return _listeners(this, type, false);
    };
    EventEmitter.listenerCount = function(emitter, type) {
      if (typeof emitter.listenerCount === "function") {
        return emitter.listenerCount(type);
      } else {
        return listenerCount.call(emitter, type);
      }
    };
    EventEmitter.prototype.listenerCount = listenerCount;
    function listenerCount(type) {
      var events = this._events;
      if (events !== void 0) {
        var evlistener = events[type];
        if (typeof evlistener === "function") {
          return 1;
        } else if (evlistener !== void 0) {
          return evlistener.length;
        }
      }
      return 0;
    }
    EventEmitter.prototype.eventNames = function eventNames() {
      return this._eventsCount > 0 ? ReflectOwnKeys(this._events) : [];
    };
    function arrayClone(arr, n11) {
      var copy = new Array(n11);
      for (var i8 = 0; i8 < n11; ++i8)
        copy[i8] = arr[i8];
      return copy;
    }
    function spliceOne(list, index) {
      for (; index + 1 < list.length; index++)
        list[index] = list[index + 1];
      list.pop();
    }
    function unwrapListeners(arr) {
      var ret = new Array(arr.length);
      for (var i8 = 0; i8 < ret.length; ++i8) {
        ret[i8] = arr[i8].listener || arr[i8];
      }
      return ret;
    }
    function once(emitter, name2) {
      return new Promise(function(resolve, reject) {
        function errorListener(err) {
          emitter.removeListener(name2, resolver);
          reject(err);
        }
        function resolver() {
          if (typeof emitter.removeListener === "function") {
            emitter.removeListener("error", errorListener);
          }
          resolve([].slice.call(arguments));
        }
        ;
        eventTargetAgnosticAddListener(emitter, name2, resolver, { once: true });
        if (name2 !== "error") {
          addErrorHandlerIfEventEmitter(emitter, errorListener, { once: true });
        }
      });
    }
    function addErrorHandlerIfEventEmitter(emitter, handler, flags) {
      if (typeof emitter.on === "function") {
        eventTargetAgnosticAddListener(emitter, "error", handler, flags);
      }
    }
    function eventTargetAgnosticAddListener(emitter, name2, listener, flags) {
      if (typeof emitter.on === "function") {
        if (flags.once) {
          emitter.once(name2, listener);
        } else {
          emitter.on(name2, listener);
        }
      } else if (typeof emitter.addEventListener === "function") {
        emitter.addEventListener(name2, function wrapListener(arg) {
          if (flags.once) {
            emitter.removeEventListener(name2, wrapListener);
          }
          listener(arg);
        });
      } else {
        throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof emitter);
      }
    }
  }
});

// node_modules/tslib/tslib.es6.js
var tslib_es6_exports = {};
__export(tslib_es6_exports, {
  __assign: () => __assign,
  __asyncDelegator: () => __asyncDelegator,
  __asyncGenerator: () => __asyncGenerator,
  __asyncValues: () => __asyncValues,
  __await: () => __await,
  __awaiter: () => __awaiter,
  __classPrivateFieldGet: () => __classPrivateFieldGet,
  __classPrivateFieldSet: () => __classPrivateFieldSet,
  __createBinding: () => __createBinding,
  __decorate: () => __decorate,
  __exportStar: () => __exportStar,
  __extends: () => __extends,
  __generator: () => __generator,
  __importDefault: () => __importDefault,
  __importStar: () => __importStar,
  __makeTemplateObject: () => __makeTemplateObject,
  __metadata: () => __metadata,
  __param: () => __param,
  __read: () => __read,
  __rest: () => __rest,
  __spread: () => __spread,
  __spreadArrays: () => __spreadArrays,
  __values: () => __values
});
function __extends(d6, b6) {
  extendStatics(d6, b6);
  function __() {
    this.constructor = d6;
  }
  d6.prototype = b6 === null ? Object.create(b6) : (__.prototype = b6.prototype, new __());
}
function __rest(s8, e10) {
  var t6 = {};
  for (var p5 in s8) if (Object.prototype.hasOwnProperty.call(s8, p5) && e10.indexOf(p5) < 0)
    t6[p5] = s8[p5];
  if (s8 != null && typeof Object.getOwnPropertySymbols === "function")
    for (var i8 = 0, p5 = Object.getOwnPropertySymbols(s8); i8 < p5.length; i8++) {
      if (e10.indexOf(p5[i8]) < 0 && Object.prototype.propertyIsEnumerable.call(s8, p5[i8]))
        t6[p5[i8]] = s8[p5[i8]];
    }
  return t6;
}
function __decorate(decorators, target, key, desc) {
  var c9 = arguments.length, r6 = c9 < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d6;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r6 = Reflect.decorate(decorators, target, key, desc);
  else for (var i8 = decorators.length - 1; i8 >= 0; i8--) if (d6 = decorators[i8]) r6 = (c9 < 3 ? d6(r6) : c9 > 3 ? d6(target, key, r6) : d6(target, key)) || r6;
  return c9 > 3 && r6 && Object.defineProperty(target, key, r6), r6;
}
function __param(paramIndex, decorator) {
  return function(target, key) {
    decorator(target, key, paramIndex);
  };
}
function __metadata(metadataKey, metadataValue) {
  if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
}
function __awaiter(thisArg, _arguments, P5, generator) {
  function adopt(value) {
    return value instanceof P5 ? value : new P5(function(resolve) {
      resolve(value);
    });
  }
  return new (P5 || (P5 = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e10) {
        reject(e10);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e10) {
        reject(e10);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
}
function __generator(thisArg, body) {
  var _4 = { label: 0, sent: function() {
    if (t6[0] & 1) throw t6[1];
    return t6[1];
  }, trys: [], ops: [] }, f6, y7, t6, g4;
  return g4 = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g4[Symbol.iterator] = function() {
    return this;
  }), g4;
  function verb(n11) {
    return function(v7) {
      return step([n11, v7]);
    };
  }
  function step(op) {
    if (f6) throw new TypeError("Generator is already executing.");
    while (_4) try {
      if (f6 = 1, y7 && (t6 = op[0] & 2 ? y7["return"] : op[0] ? y7["throw"] || ((t6 = y7["return"]) && t6.call(y7), 0) : y7.next) && !(t6 = t6.call(y7, op[1])).done) return t6;
      if (y7 = 0, t6) op = [op[0] & 2, t6.value];
      switch (op[0]) {
        case 0:
        case 1:
          t6 = op;
          break;
        case 4:
          _4.label++;
          return { value: op[1], done: false };
        case 5:
          _4.label++;
          y7 = op[1];
          op = [0];
          continue;
        case 7:
          op = _4.ops.pop();
          _4.trys.pop();
          continue;
        default:
          if (!(t6 = _4.trys, t6 = t6.length > 0 && t6[t6.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _4 = 0;
            continue;
          }
          if (op[0] === 3 && (!t6 || op[1] > t6[0] && op[1] < t6[3])) {
            _4.label = op[1];
            break;
          }
          if (op[0] === 6 && _4.label < t6[1]) {
            _4.label = t6[1];
            t6 = op;
            break;
          }
          if (t6 && _4.label < t6[2]) {
            _4.label = t6[2];
            _4.ops.push(op);
            break;
          }
          if (t6[2]) _4.ops.pop();
          _4.trys.pop();
          continue;
      }
      op = body.call(thisArg, _4);
    } catch (e10) {
      op = [6, e10];
      y7 = 0;
    } finally {
      f6 = t6 = 0;
    }
    if (op[0] & 5) throw op[1];
    return { value: op[0] ? op[1] : void 0, done: true };
  }
}
function __createBinding(o10, m4, k7, k22) {
  if (k22 === void 0) k22 = k7;
  o10[k22] = m4[k7];
}
function __exportStar(m4, exports) {
  for (var p5 in m4) if (p5 !== "default" && !exports.hasOwnProperty(p5)) exports[p5] = m4[p5];
}
function __values(o10) {
  var s8 = typeof Symbol === "function" && Symbol.iterator, m4 = s8 && o10[s8], i8 = 0;
  if (m4) return m4.call(o10);
  if (o10 && typeof o10.length === "number") return {
    next: function() {
      if (o10 && i8 >= o10.length) o10 = void 0;
      return { value: o10 && o10[i8++], done: !o10 };
    }
  };
  throw new TypeError(s8 ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function __read(o10, n11) {
  var m4 = typeof Symbol === "function" && o10[Symbol.iterator];
  if (!m4) return o10;
  var i8 = m4.call(o10), r6, ar4 = [], e10;
  try {
    while ((n11 === void 0 || n11-- > 0) && !(r6 = i8.next()).done) ar4.push(r6.value);
  } catch (error) {
    e10 = { error };
  } finally {
    try {
      if (r6 && !r6.done && (m4 = i8["return"])) m4.call(i8);
    } finally {
      if (e10) throw e10.error;
    }
  }
  return ar4;
}
function __spread() {
  for (var ar4 = [], i8 = 0; i8 < arguments.length; i8++)
    ar4 = ar4.concat(__read(arguments[i8]));
  return ar4;
}
function __spreadArrays() {
  for (var s8 = 0, i8 = 0, il = arguments.length; i8 < il; i8++) s8 += arguments[i8].length;
  for (var r6 = Array(s8), k7 = 0, i8 = 0; i8 < il; i8++)
    for (var a5 = arguments[i8], j3 = 0, jl = a5.length; j3 < jl; j3++, k7++)
      r6[k7] = a5[j3];
  return r6;
}
function __await(v7) {
  return this instanceof __await ? (this.v = v7, this) : new __await(v7);
}
function __asyncGenerator(thisArg, _arguments, generator) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var g4 = generator.apply(thisArg, _arguments || []), i8, q2 = [];
  return i8 = {}, verb("next"), verb("throw"), verb("return"), i8[Symbol.asyncIterator] = function() {
    return this;
  }, i8;
  function verb(n11) {
    if (g4[n11]) i8[n11] = function(v7) {
      return new Promise(function(a5, b6) {
        q2.push([n11, v7, a5, b6]) > 1 || resume(n11, v7);
      });
    };
  }
  function resume(n11, v7) {
    try {
      step(g4[n11](v7));
    } catch (e10) {
      settle(q2[0][3], e10);
    }
  }
  function step(r6) {
    r6.value instanceof __await ? Promise.resolve(r6.value.v).then(fulfill, reject) : settle(q2[0][2], r6);
  }
  function fulfill(value) {
    resume("next", value);
  }
  function reject(value) {
    resume("throw", value);
  }
  function settle(f6, v7) {
    if (f6(v7), q2.shift(), q2.length) resume(q2[0][0], q2[0][1]);
  }
}
function __asyncDelegator(o10) {
  var i8, p5;
  return i8 = {}, verb("next"), verb("throw", function(e10) {
    throw e10;
  }), verb("return"), i8[Symbol.iterator] = function() {
    return this;
  }, i8;
  function verb(n11, f6) {
    i8[n11] = o10[n11] ? function(v7) {
      return (p5 = !p5) ? { value: __await(o10[n11](v7)), done: n11 === "return" } : f6 ? f6(v7) : v7;
    } : f6;
  }
}
function __asyncValues(o10) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var m4 = o10[Symbol.asyncIterator], i8;
  return m4 ? m4.call(o10) : (o10 = typeof __values === "function" ? __values(o10) : o10[Symbol.iterator](), i8 = {}, verb("next"), verb("throw"), verb("return"), i8[Symbol.asyncIterator] = function() {
    return this;
  }, i8);
  function verb(n11) {
    i8[n11] = o10[n11] && function(v7) {
      return new Promise(function(resolve, reject) {
        v7 = o10[n11](v7), settle(resolve, reject, v7.done, v7.value);
      });
    };
  }
  function settle(resolve, reject, d6, v7) {
    Promise.resolve(v7).then(function(v8) {
      resolve({ value: v8, done: d6 });
    }, reject);
  }
}
function __makeTemplateObject(cooked, raw) {
  if (Object.defineProperty) {
    Object.defineProperty(cooked, "raw", { value: raw });
  } else {
    cooked.raw = raw;
  }
  return cooked;
}
function __importStar(mod2) {
  if (mod2 && mod2.__esModule) return mod2;
  var result = {};
  if (mod2 != null) {
    for (var k7 in mod2) if (Object.hasOwnProperty.call(mod2, k7)) result[k7] = mod2[k7];
  }
  result.default = mod2;
  return result;
}
function __importDefault(mod2) {
  return mod2 && mod2.__esModule ? mod2 : { default: mod2 };
}
function __classPrivateFieldGet(receiver, privateMap) {
  if (!privateMap.has(receiver)) {
    throw new TypeError("attempted to get private field on non-instance");
  }
  return privateMap.get(receiver);
}
function __classPrivateFieldSet(receiver, privateMap, value) {
  if (!privateMap.has(receiver)) {
    throw new TypeError("attempted to set private field on non-instance");
  }
  privateMap.set(receiver, value);
  return value;
}
var extendStatics, __assign;
var init_tslib_es6 = __esm({
  "node_modules/tslib/tslib.es6.js"() {
    extendStatics = function(d6, b6) {
      extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d7, b7) {
        d7.__proto__ = b7;
      } || function(d7, b7) {
        for (var p5 in b7) if (b7.hasOwnProperty(p5)) d7[p5] = b7[p5];
      };
      return extendStatics(d6, b6);
    };
    __assign = function() {
      __assign = Object.assign || function __assign2(t6) {
        for (var s8, i8 = 1, n11 = arguments.length; i8 < n11; i8++) {
          s8 = arguments[i8];
          for (var p5 in s8) if (Object.prototype.hasOwnProperty.call(s8, p5)) t6[p5] = s8[p5];
        }
        return t6;
      };
      return __assign.apply(this, arguments);
    };
  }
});

// node_modules/@walletconnect/time/dist/cjs/utils/delay.js
var require_delay = __commonJS({
  "node_modules/@walletconnect/time/dist/cjs/utils/delay.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.delay = void 0;
    function delay(timeout) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(true);
        }, timeout);
      });
    }
    exports.delay = delay;
  }
});

// node_modules/@walletconnect/time/dist/cjs/constants/misc.js
var require_misc = __commonJS({
  "node_modules/@walletconnect/time/dist/cjs/constants/misc.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ONE_THOUSAND = exports.ONE_HUNDRED = void 0;
    exports.ONE_HUNDRED = 100;
    exports.ONE_THOUSAND = 1e3;
  }
});

// node_modules/@walletconnect/time/dist/cjs/constants/time.js
var require_time = __commonJS({
  "node_modules/@walletconnect/time/dist/cjs/constants/time.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ONE_YEAR = exports.FOUR_WEEKS = exports.THREE_WEEKS = exports.TWO_WEEKS = exports.ONE_WEEK = exports.THIRTY_DAYS = exports.SEVEN_DAYS = exports.FIVE_DAYS = exports.THREE_DAYS = exports.ONE_DAY = exports.TWENTY_FOUR_HOURS = exports.TWELVE_HOURS = exports.SIX_HOURS = exports.THREE_HOURS = exports.ONE_HOUR = exports.SIXTY_MINUTES = exports.THIRTY_MINUTES = exports.TEN_MINUTES = exports.FIVE_MINUTES = exports.ONE_MINUTE = exports.SIXTY_SECONDS = exports.THIRTY_SECONDS = exports.TEN_SECONDS = exports.FIVE_SECONDS = exports.ONE_SECOND = void 0;
    exports.ONE_SECOND = 1;
    exports.FIVE_SECONDS = 5;
    exports.TEN_SECONDS = 10;
    exports.THIRTY_SECONDS = 30;
    exports.SIXTY_SECONDS = 60;
    exports.ONE_MINUTE = exports.SIXTY_SECONDS;
    exports.FIVE_MINUTES = exports.ONE_MINUTE * 5;
    exports.TEN_MINUTES = exports.ONE_MINUTE * 10;
    exports.THIRTY_MINUTES = exports.ONE_MINUTE * 30;
    exports.SIXTY_MINUTES = exports.ONE_MINUTE * 60;
    exports.ONE_HOUR = exports.SIXTY_MINUTES;
    exports.THREE_HOURS = exports.ONE_HOUR * 3;
    exports.SIX_HOURS = exports.ONE_HOUR * 6;
    exports.TWELVE_HOURS = exports.ONE_HOUR * 12;
    exports.TWENTY_FOUR_HOURS = exports.ONE_HOUR * 24;
    exports.ONE_DAY = exports.TWENTY_FOUR_HOURS;
    exports.THREE_DAYS = exports.ONE_DAY * 3;
    exports.FIVE_DAYS = exports.ONE_DAY * 5;
    exports.SEVEN_DAYS = exports.ONE_DAY * 7;
    exports.THIRTY_DAYS = exports.ONE_DAY * 30;
    exports.ONE_WEEK = exports.SEVEN_DAYS;
    exports.TWO_WEEKS = exports.ONE_WEEK * 2;
    exports.THREE_WEEKS = exports.ONE_WEEK * 3;
    exports.FOUR_WEEKS = exports.ONE_WEEK * 4;
    exports.ONE_YEAR = exports.ONE_DAY * 365;
  }
});

// node_modules/@walletconnect/time/dist/cjs/constants/index.js
var require_constants = __commonJS({
  "node_modules/@walletconnect/time/dist/cjs/constants/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    tslib_1.__exportStar(require_misc(), exports);
    tslib_1.__exportStar(require_time(), exports);
  }
});

// node_modules/@walletconnect/time/dist/cjs/utils/convert.js
var require_convert = __commonJS({
  "node_modules/@walletconnect/time/dist/cjs/utils/convert.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.fromMiliseconds = exports.toMiliseconds = void 0;
    var constants_1 = require_constants();
    function toMiliseconds(seconds) {
      return seconds * constants_1.ONE_THOUSAND;
    }
    exports.toMiliseconds = toMiliseconds;
    function fromMiliseconds(miliseconds) {
      return Math.floor(miliseconds / constants_1.ONE_THOUSAND);
    }
    exports.fromMiliseconds = fromMiliseconds;
  }
});

// node_modules/@walletconnect/time/dist/cjs/utils/index.js
var require_utils = __commonJS({
  "node_modules/@walletconnect/time/dist/cjs/utils/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    tslib_1.__exportStar(require_delay(), exports);
    tslib_1.__exportStar(require_convert(), exports);
  }
});

// node_modules/@walletconnect/time/dist/cjs/watch.js
var require_watch = __commonJS({
  "node_modules/@walletconnect/time/dist/cjs/watch.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Watch = void 0;
    var Watch = class {
      constructor() {
        this.timestamps = /* @__PURE__ */ new Map();
      }
      start(label) {
        if (this.timestamps.has(label)) {
          throw new Error(`Watch already started for label: ${label}`);
        }
        this.timestamps.set(label, { started: Date.now() });
      }
      stop(label) {
        const timestamp = this.get(label);
        if (typeof timestamp.elapsed !== "undefined") {
          throw new Error(`Watch already stopped for label: ${label}`);
        }
        const elapsed = Date.now() - timestamp.started;
        this.timestamps.set(label, { started: timestamp.started, elapsed });
      }
      get(label) {
        const timestamp = this.timestamps.get(label);
        if (typeof timestamp === "undefined") {
          throw new Error(`No timestamp found for label: ${label}`);
        }
        return timestamp;
      }
      elapsed(label) {
        const timestamp = this.get(label);
        const elapsed = timestamp.elapsed || Date.now() - timestamp.started;
        return elapsed;
      }
    };
    exports.Watch = Watch;
    exports.default = Watch;
  }
});

// node_modules/@walletconnect/time/dist/cjs/types/watch.js
var require_watch2 = __commonJS({
  "node_modules/@walletconnect/time/dist/cjs/types/watch.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.IWatch = void 0;
    var IWatch = class {
    };
    exports.IWatch = IWatch;
  }
});

// node_modules/@walletconnect/time/dist/cjs/types/index.js
var require_types = __commonJS({
  "node_modules/@walletconnect/time/dist/cjs/types/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    tslib_1.__exportStar(require_watch2(), exports);
  }
});

// node_modules/@walletconnect/time/dist/cjs/index.js
var require_cjs = __commonJS({
  "node_modules/@walletconnect/time/dist/cjs/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    tslib_1.__exportStar(require_utils(), exports);
    tslib_1.__exportStar(require_watch(), exports);
    tslib_1.__exportStar(require_types(), exports);
    tslib_1.__exportStar(require_constants(), exports);
  }
});

// node_modules/quick-format-unescaped/index.js
var require_quick_format_unescaped = __commonJS({
  "node_modules/quick-format-unescaped/index.js"(exports, module) {
    "use strict";
    function tryStringify(o10) {
      try {
        return JSON.stringify(o10);
      } catch (e10) {
        return '"[Circular]"';
      }
    }
    module.exports = format;
    function format(f6, args, opts) {
      var ss = opts && opts.stringify || tryStringify;
      var offset = 1;
      if (typeof f6 === "object" && f6 !== null) {
        var len = args.length + offset;
        if (len === 1) return f6;
        var objects = new Array(len);
        objects[0] = ss(f6);
        for (var index = 1; index < len; index++) {
          objects[index] = ss(args[index]);
        }
        return objects.join(" ");
      }
      if (typeof f6 !== "string") {
        return f6;
      }
      var argLen = args.length;
      if (argLen === 0) return f6;
      var str = "";
      var a5 = 1 - offset;
      var lastPos = -1;
      var flen = f6 && f6.length || 0;
      for (var i8 = 0; i8 < flen; ) {
        if (f6.charCodeAt(i8) === 37 && i8 + 1 < flen) {
          lastPos = lastPos > -1 ? lastPos : 0;
          switch (f6.charCodeAt(i8 + 1)) {
            case 100:
            // 'd'
            case 102:
              if (a5 >= argLen)
                break;
              if (args[a5] == null) break;
              if (lastPos < i8)
                str += f6.slice(lastPos, i8);
              str += Number(args[a5]);
              lastPos = i8 + 2;
              i8++;
              break;
            case 105:
              if (a5 >= argLen)
                break;
              if (args[a5] == null) break;
              if (lastPos < i8)
                str += f6.slice(lastPos, i8);
              str += Math.floor(Number(args[a5]));
              lastPos = i8 + 2;
              i8++;
              break;
            case 79:
            // 'O'
            case 111:
            // 'o'
            case 106:
              if (a5 >= argLen)
                break;
              if (args[a5] === void 0) break;
              if (lastPos < i8)
                str += f6.slice(lastPos, i8);
              var type = typeof args[a5];
              if (type === "string") {
                str += "'" + args[a5] + "'";
                lastPos = i8 + 2;
                i8++;
                break;
              }
              if (type === "function") {
                str += args[a5].name || "<anonymous>";
                lastPos = i8 + 2;
                i8++;
                break;
              }
              str += ss(args[a5]);
              lastPos = i8 + 2;
              i8++;
              break;
            case 115:
              if (a5 >= argLen)
                break;
              if (lastPos < i8)
                str += f6.slice(lastPos, i8);
              str += String(args[a5]);
              lastPos = i8 + 2;
              i8++;
              break;
            case 37:
              if (lastPos < i8)
                str += f6.slice(lastPos, i8);
              str += "%";
              lastPos = i8 + 2;
              i8++;
              a5--;
              break;
          }
          ++a5;
        }
        ++i8;
      }
      if (lastPos === -1)
        return f6;
      else if (lastPos < flen) {
        str += f6.slice(lastPos);
      }
      return str;
    }
  }
});

// node_modules/pino/browser.js
var require_browser = __commonJS({
  "node_modules/pino/browser.js"(exports, module) {
    "use strict";
    var format = require_quick_format_unescaped();
    module.exports = pino;
    var _console = pfGlobalThisOrFallback().console || {};
    var stdSerializers = {
      mapHttpRequest: mock,
      mapHttpResponse: mock,
      wrapRequestSerializer: passthrough,
      wrapResponseSerializer: passthrough,
      wrapErrorSerializer: passthrough,
      req: mock,
      res: mock,
      err: asErrValue
    };
    function shouldSerialize(serialize, serializers) {
      if (Array.isArray(serialize)) {
        const hasToFilter = serialize.filter(function(k7) {
          return k7 !== "!stdSerializers.err";
        });
        return hasToFilter;
      } else if (serialize === true) {
        return Object.keys(serializers);
      }
      return false;
    }
    function pino(opts) {
      opts = opts || {};
      opts.browser = opts.browser || {};
      const transmit2 = opts.browser.transmit;
      if (transmit2 && typeof transmit2.send !== "function") {
        throw Error("pino: transmit option must have a send function");
      }
      const proto = opts.browser.write || _console;
      if (opts.browser.write) opts.browser.asObject = true;
      const serializers = opts.serializers || {};
      const serialize = shouldSerialize(opts.browser.serialize, serializers);
      let stdErrSerialize = opts.browser.serialize;
      if (Array.isArray(opts.browser.serialize) && opts.browser.serialize.indexOf("!stdSerializers.err") > -1) stdErrSerialize = false;
      const levels = ["error", "fatal", "warn", "info", "debug", "trace"];
      if (typeof proto === "function") {
        proto.error = proto.fatal = proto.warn = proto.info = proto.debug = proto.trace = proto;
      }
      if (opts.enabled === false) opts.level = "silent";
      const level = opts.level || "info";
      const logger = Object.create(proto);
      if (!logger.log) logger.log = noop2;
      Object.defineProperty(logger, "levelVal", {
        get: getLevelVal
      });
      Object.defineProperty(logger, "level", {
        get: getLevel,
        set: setLevel
      });
      const setOpts = {
        transmit: transmit2,
        serialize,
        asObject: opts.browser.asObject,
        levels,
        timestamp: getTimeFunction(opts)
      };
      logger.levels = pino.levels;
      logger.level = level;
      logger.setMaxListeners = logger.getMaxListeners = logger.emit = logger.addListener = logger.on = logger.prependListener = logger.once = logger.prependOnceListener = logger.removeListener = logger.removeAllListeners = logger.listeners = logger.listenerCount = logger.eventNames = logger.write = logger.flush = noop2;
      logger.serializers = serializers;
      logger._serialize = serialize;
      logger._stdErrSerialize = stdErrSerialize;
      logger.child = child;
      if (transmit2) logger._logEvent = createLogEventShape();
      function getLevelVal() {
        return this.level === "silent" ? Infinity : this.levels.values[this.level];
      }
      function getLevel() {
        return this._level;
      }
      function setLevel(level2) {
        if (level2 !== "silent" && !this.levels.values[level2]) {
          throw Error("unknown level " + level2);
        }
        this._level = level2;
        set2(setOpts, logger, "error", "log");
        set2(setOpts, logger, "fatal", "error");
        set2(setOpts, logger, "warn", "error");
        set2(setOpts, logger, "info", "log");
        set2(setOpts, logger, "debug", "log");
        set2(setOpts, logger, "trace", "log");
      }
      function child(bindings, childOptions) {
        if (!bindings) {
          throw new Error("missing bindings for child Pino");
        }
        childOptions = childOptions || {};
        if (serialize && bindings.serializers) {
          childOptions.serializers = bindings.serializers;
        }
        const childOptionsSerializers = childOptions.serializers;
        if (serialize && childOptionsSerializers) {
          var childSerializers = Object.assign({}, serializers, childOptionsSerializers);
          var childSerialize = opts.browser.serialize === true ? Object.keys(childSerializers) : serialize;
          delete bindings.serializers;
          applySerializers([bindings], childSerialize, childSerializers, this._stdErrSerialize);
        }
        function Child(parent) {
          this._childLevel = (parent._childLevel | 0) + 1;
          this.error = bind(parent, bindings, "error");
          this.fatal = bind(parent, bindings, "fatal");
          this.warn = bind(parent, bindings, "warn");
          this.info = bind(parent, bindings, "info");
          this.debug = bind(parent, bindings, "debug");
          this.trace = bind(parent, bindings, "trace");
          if (childSerializers) {
            this.serializers = childSerializers;
            this._serialize = childSerialize;
          }
          if (transmit2) {
            this._logEvent = createLogEventShape(
              [].concat(parent._logEvent.bindings, bindings)
            );
          }
        }
        Child.prototype = this;
        return new Child(this);
      }
      return logger;
    }
    pino.levels = {
      values: {
        fatal: 60,
        error: 50,
        warn: 40,
        info: 30,
        debug: 20,
        trace: 10
      },
      labels: {
        10: "trace",
        20: "debug",
        30: "info",
        40: "warn",
        50: "error",
        60: "fatal"
      }
    };
    pino.stdSerializers = stdSerializers;
    pino.stdTimeFunctions = Object.assign({}, { nullTime, epochTime, unixTime, isoTime });
    function set2(opts, logger, level, fallback) {
      const proto = Object.getPrototypeOf(logger);
      logger[level] = logger.levelVal > logger.levels.values[level] ? noop2 : proto[level] ? proto[level] : _console[level] || _console[fallback] || noop2;
      wrap2(opts, logger, level);
    }
    function wrap2(opts, logger, level) {
      if (!opts.transmit && logger[level] === noop2) return;
      logger[level] = /* @__PURE__ */ function(write) {
        return function LOG() {
          const ts2 = opts.timestamp();
          const args = new Array(arguments.length);
          const proto = Object.getPrototypeOf && Object.getPrototypeOf(this) === _console ? _console : this;
          for (var i8 = 0; i8 < args.length; i8++) args[i8] = arguments[i8];
          if (opts.serialize && !opts.asObject) {
            applySerializers(args, this._serialize, this.serializers, this._stdErrSerialize);
          }
          if (opts.asObject) write.call(proto, asObject(this, level, args, ts2));
          else write.apply(proto, args);
          if (opts.transmit) {
            const transmitLevel = opts.transmit.level || logger.level;
            const transmitValue = pino.levels.values[transmitLevel];
            const methodValue = pino.levels.values[level];
            if (methodValue < transmitValue) return;
            transmit(this, {
              ts: ts2,
              methodLevel: level,
              methodValue,
              transmitLevel,
              transmitValue: pino.levels.values[opts.transmit.level || logger.level],
              send: opts.transmit.send,
              val: logger.levelVal
            }, args);
          }
        };
      }(logger[level]);
    }
    function asObject(logger, level, args, ts2) {
      if (logger._serialize) applySerializers(args, logger._serialize, logger.serializers, logger._stdErrSerialize);
      const argsCloned = args.slice();
      let msg = argsCloned[0];
      const o10 = {};
      if (ts2) {
        o10.time = ts2;
      }
      o10.level = pino.levels.values[level];
      let lvl = (logger._childLevel | 0) + 1;
      if (lvl < 1) lvl = 1;
      if (msg !== null && typeof msg === "object") {
        while (lvl-- && typeof argsCloned[0] === "object") {
          Object.assign(o10, argsCloned.shift());
        }
        msg = argsCloned.length ? format(argsCloned.shift(), argsCloned) : void 0;
      } else if (typeof msg === "string") msg = format(argsCloned.shift(), argsCloned);
      if (msg !== void 0) o10.msg = msg;
      return o10;
    }
    function applySerializers(args, serialize, serializers, stdErrSerialize) {
      for (const i8 in args) {
        if (stdErrSerialize && args[i8] instanceof Error) {
          args[i8] = pino.stdSerializers.err(args[i8]);
        } else if (typeof args[i8] === "object" && !Array.isArray(args[i8])) {
          for (const k7 in args[i8]) {
            if (serialize && serialize.indexOf(k7) > -1 && k7 in serializers) {
              args[i8][k7] = serializers[k7](args[i8][k7]);
            }
          }
        }
      }
    }
    function bind(parent, bindings, level) {
      return function() {
        const args = new Array(1 + arguments.length);
        args[0] = bindings;
        for (var i8 = 1; i8 < args.length; i8++) {
          args[i8] = arguments[i8 - 1];
        }
        return parent[level].apply(this, args);
      };
    }
    function transmit(logger, opts, args) {
      const send = opts.send;
      const ts2 = opts.ts;
      const methodLevel = opts.methodLevel;
      const methodValue = opts.methodValue;
      const val = opts.val;
      const bindings = logger._logEvent.bindings;
      applySerializers(
        args,
        logger._serialize || Object.keys(logger.serializers),
        logger.serializers,
        logger._stdErrSerialize === void 0 ? true : logger._stdErrSerialize
      );
      logger._logEvent.ts = ts2;
      logger._logEvent.messages = args.filter(function(arg) {
        return bindings.indexOf(arg) === -1;
      });
      logger._logEvent.level.label = methodLevel;
      logger._logEvent.level.value = methodValue;
      send(methodLevel, logger._logEvent, val);
      logger._logEvent = createLogEventShape(bindings);
    }
    function createLogEventShape(bindings) {
      return {
        ts: 0,
        messages: [],
        bindings: bindings || [],
        level: { label: "", value: 0 }
      };
    }
    function asErrValue(err) {
      const obj = {
        type: err.constructor.name,
        msg: err.message,
        stack: err.stack
      };
      for (const key in err) {
        if (obj[key] === void 0) {
          obj[key] = err[key];
        }
      }
      return obj;
    }
    function getTimeFunction(opts) {
      if (typeof opts.timestamp === "function") {
        return opts.timestamp;
      }
      if (opts.timestamp === false) {
        return nullTime;
      }
      return epochTime;
    }
    function mock() {
      return {};
    }
    function passthrough(a5) {
      return a5;
    }
    function noop2() {
    }
    function nullTime() {
      return false;
    }
    function epochTime() {
      return Date.now();
    }
    function unixTime() {
      return Math.round(Date.now() / 1e3);
    }
    function isoTime() {
      return new Date(Date.now()).toISOString();
    }
    function pfGlobalThisOrFallback() {
      function defd(o10) {
        return typeof o10 !== "undefined" && o10;
      }
      try {
        if (typeof globalThis !== "undefined") return globalThis;
        Object.defineProperty(Object.prototype, "globalThis", {
          get: function() {
            delete Object.prototype.globalThis;
            return this.globalThis = this;
          },
          configurable: true
        });
        return globalThis;
      } catch (e10) {
        return defd(self) || defd(window) || defd(this) || {};
      }
    }
  }
});

// node_modules/@walletconnect/window-getters/dist/cjs/index.js
var require_cjs2 = __commonJS({
  "node_modules/@walletconnect/window-getters/dist/cjs/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getLocalStorage = exports.getLocalStorageOrThrow = exports.getCrypto = exports.getCryptoOrThrow = exports.getLocation = exports.getLocationOrThrow = exports.getNavigator = exports.getNavigatorOrThrow = exports.getDocument = exports.getDocumentOrThrow = exports.getFromWindowOrThrow = exports.getFromWindow = void 0;
    function getFromWindow(name2) {
      let res = void 0;
      if (typeof window !== "undefined" && typeof window[name2] !== "undefined") {
        res = window[name2];
      }
      return res;
    }
    exports.getFromWindow = getFromWindow;
    function getFromWindowOrThrow(name2) {
      const res = getFromWindow(name2);
      if (!res) {
        throw new Error(`${name2} is not defined in Window`);
      }
      return res;
    }
    exports.getFromWindowOrThrow = getFromWindowOrThrow;
    function getDocumentOrThrow() {
      return getFromWindowOrThrow("document");
    }
    exports.getDocumentOrThrow = getDocumentOrThrow;
    function getDocument() {
      return getFromWindow("document");
    }
    exports.getDocument = getDocument;
    function getNavigatorOrThrow() {
      return getFromWindowOrThrow("navigator");
    }
    exports.getNavigatorOrThrow = getNavigatorOrThrow;
    function getNavigator() {
      return getFromWindow("navigator");
    }
    exports.getNavigator = getNavigator;
    function getLocationOrThrow() {
      return getFromWindowOrThrow("location");
    }
    exports.getLocationOrThrow = getLocationOrThrow;
    function getLocation() {
      return getFromWindow("location");
    }
    exports.getLocation = getLocation;
    function getCryptoOrThrow() {
      return getFromWindowOrThrow("crypto");
    }
    exports.getCryptoOrThrow = getCryptoOrThrow;
    function getCrypto() {
      return getFromWindow("crypto");
    }
    exports.getCrypto = getCrypto;
    function getLocalStorageOrThrow() {
      return getFromWindowOrThrow("localStorage");
    }
    exports.getLocalStorageOrThrow = getLocalStorageOrThrow;
    function getLocalStorage() {
      return getFromWindow("localStorage");
    }
    exports.getLocalStorage = getLocalStorage;
  }
});

// node_modules/@walletconnect/window-metadata/dist/cjs/index.js
var require_cjs3 = __commonJS({
  "node_modules/@walletconnect/window-metadata/dist/cjs/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getWindowMetadata = void 0;
    var window_getters_1 = require_cjs2();
    function getWindowMetadata() {
      let doc;
      let loc;
      try {
        doc = window_getters_1.getDocumentOrThrow();
        loc = window_getters_1.getLocationOrThrow();
      } catch (e10) {
        return null;
      }
      function getIcons() {
        const links = doc.getElementsByTagName("link");
        const icons2 = [];
        for (let i8 = 0; i8 < links.length; i8++) {
          const link = links[i8];
          const rel = link.getAttribute("rel");
          if (rel) {
            if (rel.toLowerCase().indexOf("icon") > -1) {
              const href = link.getAttribute("href");
              if (href) {
                if (href.toLowerCase().indexOf("https:") === -1 && href.toLowerCase().indexOf("http:") === -1 && href.indexOf("//") !== 0) {
                  let absoluteHref = loc.protocol + "//" + loc.host;
                  if (href.indexOf("/") === 0) {
                    absoluteHref += href;
                  } else {
                    const path = loc.pathname.split("/");
                    path.pop();
                    const finalPath = path.join("/");
                    absoluteHref += finalPath + "/" + href;
                  }
                  icons2.push(absoluteHref);
                } else if (href.indexOf("//") === 0) {
                  const absoluteUrl = loc.protocol + href;
                  icons2.push(absoluteUrl);
                } else {
                  icons2.push(href);
                }
              }
            }
          }
        }
        return icons2;
      }
      function getWindowMetadataOfAny(...args) {
        const metaTags = doc.getElementsByTagName("meta");
        for (let i8 = 0; i8 < metaTags.length; i8++) {
          const tag = metaTags[i8];
          const attributes = ["itemprop", "property", "name"].map((target) => tag.getAttribute(target)).filter((attr) => {
            if (attr) {
              return args.includes(attr);
            }
            return false;
          });
          if (attributes.length && attributes) {
            const content = tag.getAttribute("content");
            if (content) {
              return content;
            }
          }
        }
        return "";
      }
      function getName() {
        let name3 = getWindowMetadataOfAny("name", "og:site_name", "og:title", "twitter:title");
        if (!name3) {
          name3 = doc.title;
        }
        return name3;
      }
      function getDescription() {
        const description2 = getWindowMetadataOfAny("description", "og:description", "twitter:description", "keywords");
        return description2;
      }
      const name2 = getName();
      const description = getDescription();
      const url = loc.origin;
      const icons = getIcons();
      const meta = {
        description,
        url,
        icons,
        name: name2
      };
      return meta;
    }
    exports.getWindowMetadata = getWindowMetadata;
  }
});

// node_modules/viem/_esm/utils/data/isHex.js
function isHex(value, { strict = true } = {}) {
  if (!value)
    return false;
  if (typeof value !== "string")
    return false;
  return strict ? /^0x[0-9a-fA-F]*$/.test(value) : value.startsWith("0x");
}
var init_isHex = __esm({
  "node_modules/viem/_esm/utils/data/isHex.js"() {
  }
});

// node_modules/viem/_esm/utils/data/size.js
function size(value) {
  if (isHex(value, { strict: false }))
    return Math.ceil((value.length - 2) / 2);
  return value.length;
}
var init_size = __esm({
  "node_modules/viem/_esm/utils/data/size.js"() {
    init_isHex();
  }
});

// node_modules/viem/_esm/errors/version.js
var version;
var init_version = __esm({
  "node_modules/viem/_esm/errors/version.js"() {
    version = "2.23.2";
  }
});

// node_modules/viem/_esm/errors/base.js
function walk(err, fn3) {
  if (fn3?.(err))
    return err;
  if (err && typeof err === "object" && "cause" in err && err.cause !== void 0)
    return walk(err.cause, fn3);
  return fn3 ? null : err;
}
var errorConfig, BaseError;
var init_base = __esm({
  "node_modules/viem/_esm/errors/base.js"() {
    init_version();
    errorConfig = {
      getDocsUrl: ({ docsBaseUrl, docsPath = "", docsSlug }) => docsPath ? `${docsBaseUrl ?? "https://viem.sh"}${docsPath}${docsSlug ? `#${docsSlug}` : ""}` : void 0,
      version: `viem@${version}`
    };
    BaseError = class _BaseError extends Error {
      constructor(shortMessage, args = {}) {
        const details = (() => {
          if (args.cause instanceof _BaseError)
            return args.cause.details;
          if (args.cause?.message)
            return args.cause.message;
          return args.details;
        })();
        const docsPath = (() => {
          if (args.cause instanceof _BaseError)
            return args.cause.docsPath || args.docsPath;
          return args.docsPath;
        })();
        const docsUrl = errorConfig.getDocsUrl?.({ ...args, docsPath });
        const message = [
          shortMessage || "An error occurred.",
          "",
          ...args.metaMessages ? [...args.metaMessages, ""] : [],
          ...docsUrl ? [`Docs: ${docsUrl}`] : [],
          ...details ? [`Details: ${details}`] : [],
          ...errorConfig.version ? [`Version: ${errorConfig.version}`] : []
        ].join("\n");
        super(message, args.cause ? { cause: args.cause } : void 0);
        Object.defineProperty(this, "details", {
          enumerable: true,
          configurable: true,
          writable: true,
          value: void 0
        });
        Object.defineProperty(this, "docsPath", {
          enumerable: true,
          configurable: true,
          writable: true,
          value: void 0
        });
        Object.defineProperty(this, "metaMessages", {
          enumerable: true,
          configurable: true,
          writable: true,
          value: void 0
        });
        Object.defineProperty(this, "shortMessage", {
          enumerable: true,
          configurable: true,
          writable: true,
          value: void 0
        });
        Object.defineProperty(this, "version", {
          enumerable: true,
          configurable: true,
          writable: true,
          value: void 0
        });
        Object.defineProperty(this, "name", {
          enumerable: true,
          configurable: true,
          writable: true,
          value: "BaseError"
        });
        this.details = details;
        this.docsPath = docsPath;
        this.metaMessages = args.metaMessages;
        this.name = args.name ?? this.name;
        this.shortMessage = shortMessage;
        this.version = version;
      }
      walk(fn3) {
        return walk(this, fn3);
      }
    };
  }
});

// node_modules/viem/_esm/errors/data.js
var SizeExceedsPaddingSizeError;
var init_data = __esm({
  "node_modules/viem/_esm/errors/data.js"() {
    init_base();
    SizeExceedsPaddingSizeError = class extends BaseError {
      constructor({ size: size2, targetSize, type }) {
        super(`${type.charAt(0).toUpperCase()}${type.slice(1).toLowerCase()} size (${size2}) exceeds padding size (${targetSize}).`, { name: "SizeExceedsPaddingSizeError" });
      }
    };
  }
});

// node_modules/viem/_esm/utils/data/pad.js
function pad(hexOrBytes, { dir, size: size2 = 32 } = {}) {
  if (typeof hexOrBytes === "string")
    return padHex(hexOrBytes, { dir, size: size2 });
  return padBytes(hexOrBytes, { dir, size: size2 });
}
function padHex(hex_, { dir, size: size2 = 32 } = {}) {
  if (size2 === null)
    return hex_;
  const hex = hex_.replace("0x", "");
  if (hex.length > size2 * 2)
    throw new SizeExceedsPaddingSizeError({
      size: Math.ceil(hex.length / 2),
      targetSize: size2,
      type: "hex"
    });
  return `0x${hex[dir === "right" ? "padEnd" : "padStart"](size2 * 2, "0")}`;
}
function padBytes(bytes, { dir, size: size2 = 32 } = {}) {
  if (size2 === null)
    return bytes;
  if (bytes.length > size2)
    throw new SizeExceedsPaddingSizeError({
      size: bytes.length,
      targetSize: size2,
      type: "bytes"
    });
  const paddedBytes = new Uint8Array(size2);
  for (let i8 = 0; i8 < size2; i8++) {
    const padEnd = dir === "right";
    paddedBytes[padEnd ? i8 : size2 - i8 - 1] = bytes[padEnd ? i8 : bytes.length - i8 - 1];
  }
  return paddedBytes;
}
var init_pad = __esm({
  "node_modules/viem/_esm/utils/data/pad.js"() {
    init_data();
  }
});

// node_modules/viem/_esm/errors/encoding.js
var IntegerOutOfRangeError, SizeOverflowError;
var init_encoding = __esm({
  "node_modules/viem/_esm/errors/encoding.js"() {
    init_base();
    IntegerOutOfRangeError = class extends BaseError {
      constructor({ max, min, signed, size: size2, value }) {
        super(`Number "${value}" is not in safe ${size2 ? `${size2 * 8}-bit ${signed ? "signed" : "unsigned"} ` : ""}integer range ${max ? `(${min} to ${max})` : `(above ${min})`}`, { name: "IntegerOutOfRangeError" });
      }
    };
    SizeOverflowError = class extends BaseError {
      constructor({ givenSize, maxSize }) {
        super(`Size cannot exceed ${maxSize} bytes. Given size: ${givenSize} bytes.`, { name: "SizeOverflowError" });
      }
    };
  }
});

// node_modules/viem/_esm/utils/encoding/fromHex.js
function assertSize(hexOrBytes, { size: size2 }) {
  if (size(hexOrBytes) > size2)
    throw new SizeOverflowError({
      givenSize: size(hexOrBytes),
      maxSize: size2
    });
}
function hexToBigInt(hex, opts = {}) {
  const { signed } = opts;
  if (opts.size)
    assertSize(hex, { size: opts.size });
  const value = BigInt(hex);
  if (!signed)
    return value;
  const size2 = (hex.length - 2) / 2;
  const max = (1n << BigInt(size2) * 8n - 1n) - 1n;
  if (value <= max)
    return value;
  return value - BigInt(`0x${"f".padStart(size2 * 2, "f")}`) - 1n;
}
function hexToNumber(hex, opts = {}) {
  return Number(hexToBigInt(hex, opts));
}
var init_fromHex = __esm({
  "node_modules/viem/_esm/utils/encoding/fromHex.js"() {
    init_encoding();
    init_size();
  }
});

// node_modules/viem/_esm/utils/encoding/toHex.js
function toHex(value, opts = {}) {
  if (typeof value === "number" || typeof value === "bigint")
    return numberToHex(value, opts);
  if (typeof value === "string") {
    return stringToHex(value, opts);
  }
  if (typeof value === "boolean")
    return boolToHex(value, opts);
  return bytesToHex(value, opts);
}
function boolToHex(value, opts = {}) {
  const hex = `0x${Number(value)}`;
  if (typeof opts.size === "number") {
    assertSize(hex, { size: opts.size });
    return pad(hex, { size: opts.size });
  }
  return hex;
}
function bytesToHex(value, opts = {}) {
  let string2 = "";
  for (let i8 = 0; i8 < value.length; i8++) {
    string2 += hexes[value[i8]];
  }
  const hex = `0x${string2}`;
  if (typeof opts.size === "number") {
    assertSize(hex, { size: opts.size });
    return pad(hex, { dir: "right", size: opts.size });
  }
  return hex;
}
function numberToHex(value_, opts = {}) {
  const { signed, size: size2 } = opts;
  const value = BigInt(value_);
  let maxValue;
  if (size2) {
    if (signed)
      maxValue = (1n << BigInt(size2) * 8n - 1n) - 1n;
    else
      maxValue = 2n ** (BigInt(size2) * 8n) - 1n;
  } else if (typeof value_ === "number") {
    maxValue = BigInt(Number.MAX_SAFE_INTEGER);
  }
  const minValue = typeof maxValue === "bigint" && signed ? -maxValue - 1n : 0;
  if (maxValue && value > maxValue || value < minValue) {
    const suffix = typeof value_ === "bigint" ? "n" : "";
    throw new IntegerOutOfRangeError({
      max: maxValue ? `${maxValue}${suffix}` : void 0,
      min: `${minValue}${suffix}`,
      signed,
      size: size2,
      value: `${value_}${suffix}`
    });
  }
  const hex = `0x${(signed && value < 0 ? (1n << BigInt(size2 * 8)) + BigInt(value) : value).toString(16)}`;
  if (size2)
    return pad(hex, { size: size2 });
  return hex;
}
function stringToHex(value_, opts = {}) {
  const value = encoder.encode(value_);
  return bytesToHex(value, opts);
}
var hexes, encoder;
var init_toHex = __esm({
  "node_modules/viem/_esm/utils/encoding/toHex.js"() {
    init_encoding();
    init_pad();
    init_fromHex();
    hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_v, i8) => i8.toString(16).padStart(2, "0"));
    encoder = /* @__PURE__ */ new TextEncoder();
  }
});

// node_modules/viem/_esm/utils/encoding/toBytes.js
function toBytes(value, opts = {}) {
  if (typeof value === "number" || typeof value === "bigint")
    return numberToBytes(value, opts);
  if (typeof value === "boolean")
    return boolToBytes(value, opts);
  if (isHex(value))
    return hexToBytes(value, opts);
  return stringToBytes(value, opts);
}
function boolToBytes(value, opts = {}) {
  const bytes = new Uint8Array(1);
  bytes[0] = Number(value);
  if (typeof opts.size === "number") {
    assertSize(bytes, { size: opts.size });
    return pad(bytes, { size: opts.size });
  }
  return bytes;
}
function charCodeToBase16(char) {
  if (char >= charCodeMap.zero && char <= charCodeMap.nine)
    return char - charCodeMap.zero;
  if (char >= charCodeMap.A && char <= charCodeMap.F)
    return char - (charCodeMap.A - 10);
  if (char >= charCodeMap.a && char <= charCodeMap.f)
    return char - (charCodeMap.a - 10);
  return void 0;
}
function hexToBytes(hex_, opts = {}) {
  let hex = hex_;
  if (opts.size) {
    assertSize(hex, { size: opts.size });
    hex = pad(hex, { dir: "right", size: opts.size });
  }
  let hexString = hex.slice(2);
  if (hexString.length % 2)
    hexString = `0${hexString}`;
  const length2 = hexString.length / 2;
  const bytes = new Uint8Array(length2);
  for (let index = 0, j3 = 0; index < length2; index++) {
    const nibbleLeft = charCodeToBase16(hexString.charCodeAt(j3++));
    const nibbleRight = charCodeToBase16(hexString.charCodeAt(j3++));
    if (nibbleLeft === void 0 || nibbleRight === void 0) {
      throw new BaseError(`Invalid byte sequence ("${hexString[j3 - 2]}${hexString[j3 - 1]}" in "${hexString}").`);
    }
    bytes[index] = nibbleLeft * 16 + nibbleRight;
  }
  return bytes;
}
function numberToBytes(value, opts) {
  const hex = numberToHex(value, opts);
  return hexToBytes(hex);
}
function stringToBytes(value, opts = {}) {
  const bytes = encoder2.encode(value);
  if (typeof opts.size === "number") {
    assertSize(bytes, { size: opts.size });
    return pad(bytes, { dir: "right", size: opts.size });
  }
  return bytes;
}
var encoder2, charCodeMap;
var init_toBytes = __esm({
  "node_modules/viem/_esm/utils/encoding/toBytes.js"() {
    init_base();
    init_isHex();
    init_pad();
    init_fromHex();
    init_toHex();
    encoder2 = /* @__PURE__ */ new TextEncoder();
    charCodeMap = {
      zero: 48,
      nine: 57,
      A: 65,
      F: 70,
      a: 97,
      f: 102
    };
  }
});

// node_modules/viem/node_modules/@noble/hashes/esm/_assert.js
function anumber(n11) {
  if (!Number.isSafeInteger(n11) || n11 < 0)
    throw new Error("positive integer expected, got " + n11);
}
function isBytes(a5) {
  return a5 instanceof Uint8Array || ArrayBuffer.isView(a5) && a5.constructor.name === "Uint8Array";
}
function abytes(b6, ...lengths) {
  if (!isBytes(b6))
    throw new Error("Uint8Array expected");
  if (lengths.length > 0 && !lengths.includes(b6.length))
    throw new Error("Uint8Array expected of length " + lengths + ", got length=" + b6.length);
}
function ahash(h8) {
  if (typeof h8 !== "function" || typeof h8.create !== "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  anumber(h8.outputLen);
  anumber(h8.blockLen);
}
function aexists(instance, checkFinished = true) {
  if (instance.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (checkFinished && instance.finished)
    throw new Error("Hash#digest() has already been called");
}
function aoutput(out, instance) {
  abytes(out);
  const min = instance.outputLen;
  if (out.length < min) {
    throw new Error("digestInto() expects output buffer of length at least " + min);
  }
}
var init_assert = __esm({
  "node_modules/viem/node_modules/@noble/hashes/esm/_assert.js"() {
  }
});

// node_modules/viem/node_modules/@noble/hashes/esm/_u64.js
function fromBig(n11, le4 = false) {
  if (le4)
    return { h: Number(n11 & U32_MASK64), l: Number(n11 >> _32n & U32_MASK64) };
  return { h: Number(n11 >> _32n & U32_MASK64) | 0, l: Number(n11 & U32_MASK64) | 0 };
}
function split(lst, le4 = false) {
  let Ah = new Uint32Array(lst.length);
  let Al = new Uint32Array(lst.length);
  for (let i8 = 0; i8 < lst.length; i8++) {
    const { h: h8, l: l12 } = fromBig(lst[i8], le4);
    [Ah[i8], Al[i8]] = [h8, l12];
  }
  return [Ah, Al];
}
var U32_MASK64, _32n, rotlSH, rotlSL, rotlBH, rotlBL;
var init_u64 = __esm({
  "node_modules/viem/node_modules/@noble/hashes/esm/_u64.js"() {
    U32_MASK64 = /* @__PURE__ */ BigInt(2 ** 32 - 1);
    _32n = /* @__PURE__ */ BigInt(32);
    rotlSH = (h8, l12, s8) => h8 << s8 | l12 >>> 32 - s8;
    rotlSL = (h8, l12, s8) => l12 << s8 | h8 >>> 32 - s8;
    rotlBH = (h8, l12, s8) => l12 << s8 - 32 | h8 >>> 64 - s8;
    rotlBL = (h8, l12, s8) => h8 << s8 - 32 | l12 >>> 64 - s8;
  }
});

// node_modules/viem/node_modules/@noble/hashes/esm/crypto.js
var crypto2;
var init_crypto = __esm({
  "node_modules/viem/node_modules/@noble/hashes/esm/crypto.js"() {
    crypto2 = typeof globalThis === "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
  }
});

// node_modules/viem/node_modules/@noble/hashes/esm/utils.js
function u32(arr) {
  return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr(word, shift) {
  return word << 32 - shift | word >>> shift;
}
function byteSwap(word) {
  return word << 24 & 4278190080 | word << 8 & 16711680 | word >>> 8 & 65280 | word >>> 24 & 255;
}
function byteSwap32(arr) {
  for (let i8 = 0; i8 < arr.length; i8++) {
    arr[i8] = byteSwap(arr[i8]);
  }
}
function utf8ToBytes(str) {
  if (typeof str !== "string")
    throw new Error("utf8ToBytes expected string, got " + typeof str);
  return new Uint8Array(new TextEncoder().encode(str));
}
function toBytes2(data2) {
  if (typeof data2 === "string")
    data2 = utf8ToBytes(data2);
  abytes(data2);
  return data2;
}
function concatBytes(...arrays) {
  let sum = 0;
  for (let i8 = 0; i8 < arrays.length; i8++) {
    const a5 = arrays[i8];
    abytes(a5);
    sum += a5.length;
  }
  const res = new Uint8Array(sum);
  for (let i8 = 0, pad2 = 0; i8 < arrays.length; i8++) {
    const a5 = arrays[i8];
    res.set(a5, pad2);
    pad2 += a5.length;
  }
  return res;
}
function wrapConstructor(hashCons) {
  const hashC = (msg) => hashCons().update(toBytes2(msg)).digest();
  const tmp = hashCons();
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.create = () => hashCons();
  return hashC;
}
function wrapXOFConstructorWithOpts(hashCons) {
  const hashC = (msg, opts) => hashCons(opts).update(toBytes2(msg)).digest();
  const tmp = hashCons({});
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.create = (opts) => hashCons(opts);
  return hashC;
}
function randomBytes(bytesLength = 32) {
  if (crypto2 && typeof crypto2.getRandomValues === "function") {
    return crypto2.getRandomValues(new Uint8Array(bytesLength));
  }
  if (crypto2 && typeof crypto2.randomBytes === "function") {
    return crypto2.randomBytes(bytesLength);
  }
  throw new Error("crypto.getRandomValues must be defined");
}
var isLE, Hash;
var init_utils = __esm({
  "node_modules/viem/node_modules/@noble/hashes/esm/utils.js"() {
    init_crypto();
    init_assert();
    isLE = /* @__PURE__ */ (() => new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68)();
    Hash = class {
      // Safe version that clones internal state
      clone() {
        return this._cloneInto();
      }
    };
  }
});

// node_modules/viem/node_modules/@noble/hashes/esm/sha3.js
function keccakP(s8, rounds = 24) {
  const B4 = new Uint32Array(5 * 2);
  for (let round = 24 - rounds; round < 24; round++) {
    for (let x5 = 0; x5 < 10; x5++)
      B4[x5] = s8[x5] ^ s8[x5 + 10] ^ s8[x5 + 20] ^ s8[x5 + 30] ^ s8[x5 + 40];
    for (let x5 = 0; x5 < 10; x5 += 2) {
      const idx1 = (x5 + 8) % 10;
      const idx0 = (x5 + 2) % 10;
      const B0 = B4[idx0];
      const B1 = B4[idx0 + 1];
      const Th = rotlH(B0, B1, 1) ^ B4[idx1];
      const Tl = rotlL(B0, B1, 1) ^ B4[idx1 + 1];
      for (let y7 = 0; y7 < 50; y7 += 10) {
        s8[x5 + y7] ^= Th;
        s8[x5 + y7 + 1] ^= Tl;
      }
    }
    let curH = s8[2];
    let curL = s8[3];
    for (let t6 = 0; t6 < 24; t6++) {
      const shift = SHA3_ROTL[t6];
      const Th = rotlH(curH, curL, shift);
      const Tl = rotlL(curH, curL, shift);
      const PI = SHA3_PI[t6];
      curH = s8[PI];
      curL = s8[PI + 1];
      s8[PI] = Th;
      s8[PI + 1] = Tl;
    }
    for (let y7 = 0; y7 < 50; y7 += 10) {
      for (let x5 = 0; x5 < 10; x5++)
        B4[x5] = s8[y7 + x5];
      for (let x5 = 0; x5 < 10; x5++)
        s8[y7 + x5] ^= ~B4[(x5 + 2) % 10] & B4[(x5 + 4) % 10];
    }
    s8[0] ^= SHA3_IOTA_H[round];
    s8[1] ^= SHA3_IOTA_L[round];
  }
  B4.fill(0);
}
var SHA3_PI, SHA3_ROTL, _SHA3_IOTA, _0n, _1n, _2n, _7n, _256n, _0x71n, SHA3_IOTA_H, SHA3_IOTA_L, rotlH, rotlL, Keccak, gen, sha3_224, sha3_256, sha3_384, sha3_512, keccak_224, keccak_256, keccak_384, keccak_512, genShake, shake128, shake256;
var init_sha3 = __esm({
  "node_modules/viem/node_modules/@noble/hashes/esm/sha3.js"() {
    init_assert();
    init_u64();
    init_utils();
    SHA3_PI = [];
    SHA3_ROTL = [];
    _SHA3_IOTA = [];
    _0n = /* @__PURE__ */ BigInt(0);
    _1n = /* @__PURE__ */ BigInt(1);
    _2n = /* @__PURE__ */ BigInt(2);
    _7n = /* @__PURE__ */ BigInt(7);
    _256n = /* @__PURE__ */ BigInt(256);
    _0x71n = /* @__PURE__ */ BigInt(113);
    for (let round = 0, R4 = _1n, x5 = 1, y7 = 0; round < 24; round++) {
      [x5, y7] = [y7, (2 * x5 + 3 * y7) % 5];
      SHA3_PI.push(2 * (5 * y7 + x5));
      SHA3_ROTL.push((round + 1) * (round + 2) / 2 % 64);
      let t6 = _0n;
      for (let j3 = 0; j3 < 7; j3++) {
        R4 = (R4 << _1n ^ (R4 >> _7n) * _0x71n) % _256n;
        if (R4 & _2n)
          t6 ^= _1n << (_1n << /* @__PURE__ */ BigInt(j3)) - _1n;
      }
      _SHA3_IOTA.push(t6);
    }
    [SHA3_IOTA_H, SHA3_IOTA_L] = /* @__PURE__ */ split(_SHA3_IOTA, true);
    rotlH = (h8, l12, s8) => s8 > 32 ? rotlBH(h8, l12, s8) : rotlSH(h8, l12, s8);
    rotlL = (h8, l12, s8) => s8 > 32 ? rotlBL(h8, l12, s8) : rotlSL(h8, l12, s8);
    Keccak = class _Keccak extends Hash {
      // NOTE: we accept arguments in bytes instead of bits here.
      constructor(blockLen, suffix, outputLen, enableXOF = false, rounds = 24) {
        super();
        this.blockLen = blockLen;
        this.suffix = suffix;
        this.outputLen = outputLen;
        this.enableXOF = enableXOF;
        this.rounds = rounds;
        this.pos = 0;
        this.posOut = 0;
        this.finished = false;
        this.destroyed = false;
        anumber(outputLen);
        if (0 >= this.blockLen || this.blockLen >= 200)
          throw new Error("Sha3 supports only keccak-f1600 function");
        this.state = new Uint8Array(200);
        this.state32 = u32(this.state);
      }
      keccak() {
        if (!isLE)
          byteSwap32(this.state32);
        keccakP(this.state32, this.rounds);
        if (!isLE)
          byteSwap32(this.state32);
        this.posOut = 0;
        this.pos = 0;
      }
      update(data2) {
        aexists(this);
        const { blockLen, state: state2 } = this;
        data2 = toBytes2(data2);
        const len = data2.length;
        for (let pos = 0; pos < len; ) {
          const take = Math.min(blockLen - this.pos, len - pos);
          for (let i8 = 0; i8 < take; i8++)
            state2[this.pos++] ^= data2[pos++];
          if (this.pos === blockLen)
            this.keccak();
        }
        return this;
      }
      finish() {
        if (this.finished)
          return;
        this.finished = true;
        const { state: state2, suffix, pos, blockLen } = this;
        state2[pos] ^= suffix;
        if ((suffix & 128) !== 0 && pos === blockLen - 1)
          this.keccak();
        state2[blockLen - 1] ^= 128;
        this.keccak();
      }
      writeInto(out) {
        aexists(this, false);
        abytes(out);
        this.finish();
        const bufferOut = this.state;
        const { blockLen } = this;
        for (let pos = 0, len = out.length; pos < len; ) {
          if (this.posOut >= blockLen)
            this.keccak();
          const take = Math.min(blockLen - this.posOut, len - pos);
          out.set(bufferOut.subarray(this.posOut, this.posOut + take), pos);
          this.posOut += take;
          pos += take;
        }
        return out;
      }
      xofInto(out) {
        if (!this.enableXOF)
          throw new Error("XOF is not possible for this instance");
        return this.writeInto(out);
      }
      xof(bytes) {
        anumber(bytes);
        return this.xofInto(new Uint8Array(bytes));
      }
      digestInto(out) {
        aoutput(out, this);
        if (this.finished)
          throw new Error("digest() was already called");
        this.writeInto(out);
        this.destroy();
        return out;
      }
      digest() {
        return this.digestInto(new Uint8Array(this.outputLen));
      }
      destroy() {
        this.destroyed = true;
        this.state.fill(0);
      }
      _cloneInto(to4) {
        const { blockLen, suffix, outputLen, rounds, enableXOF } = this;
        to4 || (to4 = new _Keccak(blockLen, suffix, outputLen, enableXOF, rounds));
        to4.state32.set(this.state32);
        to4.pos = this.pos;
        to4.posOut = this.posOut;
        to4.finished = this.finished;
        to4.rounds = rounds;
        to4.suffix = suffix;
        to4.outputLen = outputLen;
        to4.enableXOF = enableXOF;
        to4.destroyed = this.destroyed;
        return to4;
      }
    };
    gen = (suffix, blockLen, outputLen) => wrapConstructor(() => new Keccak(blockLen, suffix, outputLen));
    sha3_224 = /* @__PURE__ */ gen(6, 144, 224 / 8);
    sha3_256 = /* @__PURE__ */ gen(6, 136, 256 / 8);
    sha3_384 = /* @__PURE__ */ gen(6, 104, 384 / 8);
    sha3_512 = /* @__PURE__ */ gen(6, 72, 512 / 8);
    keccak_224 = /* @__PURE__ */ gen(1, 144, 224 / 8);
    keccak_256 = /* @__PURE__ */ gen(1, 136, 256 / 8);
    keccak_384 = /* @__PURE__ */ gen(1, 104, 384 / 8);
    keccak_512 = /* @__PURE__ */ gen(1, 72, 512 / 8);
    genShake = (suffix, blockLen, outputLen) => wrapXOFConstructorWithOpts((opts = {}) => new Keccak(blockLen, suffix, opts.dkLen === void 0 ? outputLen : opts.dkLen, true));
    shake128 = /* @__PURE__ */ genShake(31, 168, 128 / 8);
    shake256 = /* @__PURE__ */ genShake(31, 136, 256 / 8);
  }
});

// node_modules/viem/_esm/utils/hash/keccak256.js
function keccak256(value, to_) {
  const to4 = to_ || "hex";
  const bytes = keccak_256(isHex(value, { strict: false }) ? toBytes(value) : value);
  if (to4 === "bytes")
    return bytes;
  return toHex(bytes);
}
var init_keccak256 = __esm({
  "node_modules/viem/_esm/utils/hash/keccak256.js"() {
    init_sha3();
    init_isHex();
    init_toBytes();
    init_toHex();
  }
});

// node_modules/viem/_esm/utils/lru.js
var LruMap;
var init_lru = __esm({
  "node_modules/viem/_esm/utils/lru.js"() {
    LruMap = class extends Map {
      constructor(size2) {
        super();
        Object.defineProperty(this, "maxSize", {
          enumerable: true,
          configurable: true,
          writable: true,
          value: void 0
        });
        this.maxSize = size2;
      }
      get(key) {
        const value = super.get(key);
        if (super.has(key) && value !== void 0) {
          this.delete(key);
          super.set(key, value);
        }
        return value;
      }
      set(key, value) {
        super.set(key, value);
        if (this.maxSize && this.size > this.maxSize) {
          const firstKey = this.keys().next().value;
          if (firstKey)
            this.delete(firstKey);
        }
        return this;
      }
    };
  }
});

// node_modules/viem/_esm/utils/address/getAddress.js
function checksumAddress(address_, chainId) {
  if (checksumAddressCache.has(`${address_}.${chainId}`))
    return checksumAddressCache.get(`${address_}.${chainId}`);
  const hexAddress = chainId ? `${chainId}${address_.toLowerCase()}` : address_.substring(2).toLowerCase();
  const hash = keccak256(stringToBytes(hexAddress), "bytes");
  const address = (chainId ? hexAddress.substring(`${chainId}0x`.length) : hexAddress).split("");
  for (let i8 = 0; i8 < 40; i8 += 2) {
    if (hash[i8 >> 1] >> 4 >= 8 && address[i8]) {
      address[i8] = address[i8].toUpperCase();
    }
    if ((hash[i8 >> 1] & 15) >= 8 && address[i8 + 1]) {
      address[i8 + 1] = address[i8 + 1].toUpperCase();
    }
  }
  const result = `0x${address.join("")}`;
  checksumAddressCache.set(`${address_}.${chainId}`, result);
  return result;
}
var checksumAddressCache;
var init_getAddress = __esm({
  "node_modules/viem/_esm/utils/address/getAddress.js"() {
    init_toBytes();
    init_keccak256();
    init_lru();
    checksumAddressCache = /* @__PURE__ */ new LruMap(8192);
  }
});

// node_modules/viem/node_modules/@noble/hashes/esm/_md.js
function setBigUint64(view, byteOffset, value, isLE2) {
  if (typeof view.setBigUint64 === "function")
    return view.setBigUint64(byteOffset, value, isLE2);
  const _32n2 = BigInt(32);
  const _u32_max = BigInt(4294967295);
  const wh = Number(value >> _32n2 & _u32_max);
  const wl = Number(value & _u32_max);
  const h8 = isLE2 ? 4 : 0;
  const l12 = isLE2 ? 0 : 4;
  view.setUint32(byteOffset + h8, wh, isLE2);
  view.setUint32(byteOffset + l12, wl, isLE2);
}
function Chi(a5, b6, c9) {
  return a5 & b6 ^ ~a5 & c9;
}
function Maj(a5, b6, c9) {
  return a5 & b6 ^ a5 & c9 ^ b6 & c9;
}
var HashMD;
var init_md = __esm({
  "node_modules/viem/node_modules/@noble/hashes/esm/_md.js"() {
    init_assert();
    init_utils();
    HashMD = class extends Hash {
      constructor(blockLen, outputLen, padOffset, isLE2) {
        super();
        this.blockLen = blockLen;
        this.outputLen = outputLen;
        this.padOffset = padOffset;
        this.isLE = isLE2;
        this.finished = false;
        this.length = 0;
        this.pos = 0;
        this.destroyed = false;
        this.buffer = new Uint8Array(blockLen);
        this.view = createView(this.buffer);
      }
      update(data2) {
        aexists(this);
        const { view, buffer, blockLen } = this;
        data2 = toBytes2(data2);
        const len = data2.length;
        for (let pos = 0; pos < len; ) {
          const take = Math.min(blockLen - this.pos, len - pos);
          if (take === blockLen) {
            const dataView = createView(data2);
            for (; blockLen <= len - pos; pos += blockLen)
              this.process(dataView, pos);
            continue;
          }
          buffer.set(data2.subarray(pos, pos + take), this.pos);
          this.pos += take;
          pos += take;
          if (this.pos === blockLen) {
            this.process(view, 0);
            this.pos = 0;
          }
        }
        this.length += data2.length;
        this.roundClean();
        return this;
      }
      digestInto(out) {
        aexists(this);
        aoutput(out, this);
        this.finished = true;
        const { buffer, view, blockLen, isLE: isLE2 } = this;
        let { pos } = this;
        buffer[pos++] = 128;
        this.buffer.subarray(pos).fill(0);
        if (this.padOffset > blockLen - pos) {
          this.process(view, 0);
          pos = 0;
        }
        for (let i8 = pos; i8 < blockLen; i8++)
          buffer[i8] = 0;
        setBigUint64(view, blockLen - 8, BigInt(this.length * 8), isLE2);
        this.process(view, 0);
        const oview = createView(out);
        const len = this.outputLen;
        if (len % 4)
          throw new Error("_sha2: outputLen should be aligned to 32bit");
        const outLen = len / 4;
        const state2 = this.get();
        if (outLen > state2.length)
          throw new Error("_sha2: outputLen bigger than state");
        for (let i8 = 0; i8 < outLen; i8++)
          oview.setUint32(4 * i8, state2[i8], isLE2);
      }
      digest() {
        const { buffer, outputLen } = this;
        this.digestInto(buffer);
        const res = buffer.slice(0, outputLen);
        this.destroy();
        return res;
      }
      _cloneInto(to4) {
        to4 || (to4 = new this.constructor());
        to4.set(...this.get());
        const { blockLen, buffer, length: length2, finished, destroyed, pos } = this;
        to4.length = length2;
        to4.pos = pos;
        to4.finished = finished;
        to4.destroyed = destroyed;
        if (length2 % blockLen)
          to4.buffer.set(buffer);
        return to4;
      }
    };
  }
});

// node_modules/viem/node_modules/@noble/hashes/esm/sha256.js
var SHA256_K, SHA256_IV, SHA256_W, SHA256, sha256;
var init_sha256 = __esm({
  "node_modules/viem/node_modules/@noble/hashes/esm/sha256.js"() {
    init_md();
    init_utils();
    SHA256_K = /* @__PURE__ */ new Uint32Array([
      1116352408,
      1899447441,
      3049323471,
      3921009573,
      961987163,
      1508970993,
      2453635748,
      2870763221,
      3624381080,
      310598401,
      607225278,
      1426881987,
      1925078388,
      2162078206,
      2614888103,
      3248222580,
      3835390401,
      4022224774,
      264347078,
      604807628,
      770255983,
      1249150122,
      1555081692,
      1996064986,
      2554220882,
      2821834349,
      2952996808,
      3210313671,
      3336571891,
      3584528711,
      113926993,
      338241895,
      666307205,
      773529912,
      1294757372,
      1396182291,
      1695183700,
      1986661051,
      2177026350,
      2456956037,
      2730485921,
      2820302411,
      3259730800,
      3345764771,
      3516065817,
      3600352804,
      4094571909,
      275423344,
      430227734,
      506948616,
      659060556,
      883997877,
      958139571,
      1322822218,
      1537002063,
      1747873779,
      1955562222,
      2024104815,
      2227730452,
      2361852424,
      2428436474,
      2756734187,
      3204031479,
      3329325298
    ]);
    SHA256_IV = /* @__PURE__ */ new Uint32Array([
      1779033703,
      3144134277,
      1013904242,
      2773480762,
      1359893119,
      2600822924,
      528734635,
      1541459225
    ]);
    SHA256_W = /* @__PURE__ */ new Uint32Array(64);
    SHA256 = class extends HashMD {
      constructor() {
        super(64, 32, 8, false);
        this.A = SHA256_IV[0] | 0;
        this.B = SHA256_IV[1] | 0;
        this.C = SHA256_IV[2] | 0;
        this.D = SHA256_IV[3] | 0;
        this.E = SHA256_IV[4] | 0;
        this.F = SHA256_IV[5] | 0;
        this.G = SHA256_IV[6] | 0;
        this.H = SHA256_IV[7] | 0;
      }
      get() {
        const { A: A4, B: B4, C: C6, D: D3, E: E6, F: F3, G: G4, H: H4 } = this;
        return [A4, B4, C6, D3, E6, F3, G4, H4];
      }
      // prettier-ignore
      set(A4, B4, C6, D3, E6, F3, G4, H4) {
        this.A = A4 | 0;
        this.B = B4 | 0;
        this.C = C6 | 0;
        this.D = D3 | 0;
        this.E = E6 | 0;
        this.F = F3 | 0;
        this.G = G4 | 0;
        this.H = H4 | 0;
      }
      process(view, offset) {
        for (let i8 = 0; i8 < 16; i8++, offset += 4)
          SHA256_W[i8] = view.getUint32(offset, false);
        for (let i8 = 16; i8 < 64; i8++) {
          const W15 = SHA256_W[i8 - 15];
          const W22 = SHA256_W[i8 - 2];
          const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3;
          const s1 = rotr(W22, 17) ^ rotr(W22, 19) ^ W22 >>> 10;
          SHA256_W[i8] = s1 + SHA256_W[i8 - 7] + s0 + SHA256_W[i8 - 16] | 0;
        }
        let { A: A4, B: B4, C: C6, D: D3, E: E6, F: F3, G: G4, H: H4 } = this;
        for (let i8 = 0; i8 < 64; i8++) {
          const sigma1 = rotr(E6, 6) ^ rotr(E6, 11) ^ rotr(E6, 25);
          const T1 = H4 + sigma1 + Chi(E6, F3, G4) + SHA256_K[i8] + SHA256_W[i8] | 0;
          const sigma0 = rotr(A4, 2) ^ rotr(A4, 13) ^ rotr(A4, 22);
          const T22 = sigma0 + Maj(A4, B4, C6) | 0;
          H4 = G4;
          G4 = F3;
          F3 = E6;
          E6 = D3 + T1 | 0;
          D3 = C6;
          C6 = B4;
          B4 = A4;
          A4 = T1 + T22 | 0;
        }
        A4 = A4 + this.A | 0;
        B4 = B4 + this.B | 0;
        C6 = C6 + this.C | 0;
        D3 = D3 + this.D | 0;
        E6 = E6 + this.E | 0;
        F3 = F3 + this.F | 0;
        G4 = G4 + this.G | 0;
        H4 = H4 + this.H | 0;
        this.set(A4, B4, C6, D3, E6, F3, G4, H4);
      }
      roundClean() {
        SHA256_W.fill(0);
      }
      destroy() {
        this.set(0, 0, 0, 0, 0, 0, 0, 0);
        this.buffer.fill(0);
      }
    };
    sha256 = /* @__PURE__ */ wrapConstructor(() => new SHA256());
  }
});

// node_modules/viem/node_modules/@noble/hashes/esm/hmac.js
var HMAC, hmac;
var init_hmac = __esm({
  "node_modules/viem/node_modules/@noble/hashes/esm/hmac.js"() {
    init_assert();
    init_utils();
    HMAC = class extends Hash {
      constructor(hash, _key) {
        super();
        this.finished = false;
        this.destroyed = false;
        ahash(hash);
        const key = toBytes2(_key);
        this.iHash = hash.create();
        if (typeof this.iHash.update !== "function")
          throw new Error("Expected instance of class which extends utils.Hash");
        this.blockLen = this.iHash.blockLen;
        this.outputLen = this.iHash.outputLen;
        const blockLen = this.blockLen;
        const pad2 = new Uint8Array(blockLen);
        pad2.set(key.length > blockLen ? hash.create().update(key).digest() : key);
        for (let i8 = 0; i8 < pad2.length; i8++)
          pad2[i8] ^= 54;
        this.iHash.update(pad2);
        this.oHash = hash.create();
        for (let i8 = 0; i8 < pad2.length; i8++)
          pad2[i8] ^= 54 ^ 92;
        this.oHash.update(pad2);
        pad2.fill(0);
      }
      update(buf) {
        aexists(this);
        this.iHash.update(buf);
        return this;
      }
      digestInto(out) {
        aexists(this);
        abytes(out, this.outputLen);
        this.finished = true;
        this.iHash.digestInto(out);
        this.oHash.update(out);
        this.oHash.digestInto(out);
        this.destroy();
      }
      digest() {
        const out = new Uint8Array(this.oHash.outputLen);
        this.digestInto(out);
        return out;
      }
      _cloneInto(to4) {
        to4 || (to4 = Object.create(Object.getPrototypeOf(this), {}));
        const { oHash, iHash, finished, destroyed, blockLen, outputLen } = this;
        to4 = to4;
        to4.finished = finished;
        to4.destroyed = destroyed;
        to4.blockLen = blockLen;
        to4.outputLen = outputLen;
        to4.oHash = oHash._cloneInto(to4.oHash);
        to4.iHash = iHash._cloneInto(to4.iHash);
        return to4;
      }
      destroy() {
        this.destroyed = true;
        this.oHash.destroy();
        this.iHash.destroy();
      }
    };
    hmac = (hash, key, message) => new HMAC(hash, key).update(message).digest();
    hmac.create = (hash, key) => new HMAC(hash, key);
  }
});

// node_modules/viem/node_modules/@noble/curves/esm/abstract/utils.js
var utils_exports = {};
__export(utils_exports, {
  aInRange: () => aInRange,
  abool: () => abool,
  abytes: () => abytes2,
  bitGet: () => bitGet,
  bitLen: () => bitLen,
  bitMask: () => bitMask,
  bitSet: () => bitSet,
  bytesToHex: () => bytesToHex2,
  bytesToNumberBE: () => bytesToNumberBE,
  bytesToNumberLE: () => bytesToNumberLE,
  concatBytes: () => concatBytes2,
  createHmacDrbg: () => createHmacDrbg,
  ensureBytes: () => ensureBytes,
  equalBytes: () => equalBytes,
  hexToBytes: () => hexToBytes2,
  hexToNumber: () => hexToNumber2,
  inRange: () => inRange,
  isBytes: () => isBytes2,
  memoized: () => memoized,
  notImplemented: () => notImplemented,
  numberToBytesBE: () => numberToBytesBE,
  numberToBytesLE: () => numberToBytesLE,
  numberToHexUnpadded: () => numberToHexUnpadded,
  numberToVarBytesBE: () => numberToVarBytesBE,
  utf8ToBytes: () => utf8ToBytes2,
  validateObject: () => validateObject
});
function isBytes2(a5) {
  return a5 instanceof Uint8Array || ArrayBuffer.isView(a5) && a5.constructor.name === "Uint8Array";
}
function abytes2(item) {
  if (!isBytes2(item))
    throw new Error("Uint8Array expected");
}
function abool(title, value) {
  if (typeof value !== "boolean")
    throw new Error(title + " boolean expected, got " + value);
}
function bytesToHex2(bytes) {
  abytes2(bytes);
  let hex = "";
  for (let i8 = 0; i8 < bytes.length; i8++) {
    hex += hexes2[bytes[i8]];
  }
  return hex;
}
function numberToHexUnpadded(num2) {
  const hex = num2.toString(16);
  return hex.length & 1 ? "0" + hex : hex;
}
function hexToNumber2(hex) {
  if (typeof hex !== "string")
    throw new Error("hex string expected, got " + typeof hex);
  return hex === "" ? _0n2 : BigInt("0x" + hex);
}
function asciiToBase16(ch) {
  if (ch >= asciis._0 && ch <= asciis._9)
    return ch - asciis._0;
  if (ch >= asciis.A && ch <= asciis.F)
    return ch - (asciis.A - 10);
  if (ch >= asciis.a && ch <= asciis.f)
    return ch - (asciis.a - 10);
  return;
}
function hexToBytes2(hex) {
  if (typeof hex !== "string")
    throw new Error("hex string expected, got " + typeof hex);
  const hl = hex.length;
  const al = hl / 2;
  if (hl % 2)
    throw new Error("hex string expected, got unpadded hex of length " + hl);
  const array = new Uint8Array(al);
  for (let ai2 = 0, hi2 = 0; ai2 < al; ai2++, hi2 += 2) {
    const n1 = asciiToBase16(hex.charCodeAt(hi2));
    const n22 = asciiToBase16(hex.charCodeAt(hi2 + 1));
    if (n1 === void 0 || n22 === void 0) {
      const char = hex[hi2] + hex[hi2 + 1];
      throw new Error('hex string expected, got non-hex character "' + char + '" at index ' + hi2);
    }
    array[ai2] = n1 * 16 + n22;
  }
  return array;
}
function bytesToNumberBE(bytes) {
  return hexToNumber2(bytesToHex2(bytes));
}
function bytesToNumberLE(bytes) {
  abytes2(bytes);
  return hexToNumber2(bytesToHex2(Uint8Array.from(bytes).reverse()));
}
function numberToBytesBE(n11, len) {
  return hexToBytes2(n11.toString(16).padStart(len * 2, "0"));
}
function numberToBytesLE(n11, len) {
  return numberToBytesBE(n11, len).reverse();
}
function numberToVarBytesBE(n11) {
  return hexToBytes2(numberToHexUnpadded(n11));
}
function ensureBytes(title, hex, expectedLength) {
  let res;
  if (typeof hex === "string") {
    try {
      res = hexToBytes2(hex);
    } catch (e10) {
      throw new Error(title + " must be hex string or Uint8Array, cause: " + e10);
    }
  } else if (isBytes2(hex)) {
    res = Uint8Array.from(hex);
  } else {
    throw new Error(title + " must be hex string or Uint8Array");
  }
  const len = res.length;
  if (typeof expectedLength === "number" && len !== expectedLength)
    throw new Error(title + " of length " + expectedLength + " expected, got " + len);
  return res;
}
function concatBytes2(...arrays) {
  let sum = 0;
  for (let i8 = 0; i8 < arrays.length; i8++) {
    const a5 = arrays[i8];
    abytes2(a5);
    sum += a5.length;
  }
  const res = new Uint8Array(sum);
  for (let i8 = 0, pad2 = 0; i8 < arrays.length; i8++) {
    const a5 = arrays[i8];
    res.set(a5, pad2);
    pad2 += a5.length;
  }
  return res;
}
function equalBytes(a5, b6) {
  if (a5.length !== b6.length)
    return false;
  let diff = 0;
  for (let i8 = 0; i8 < a5.length; i8++)
    diff |= a5[i8] ^ b6[i8];
  return diff === 0;
}
function utf8ToBytes2(str) {
  if (typeof str !== "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(str));
}
function inRange(n11, min, max) {
  return isPosBig(n11) && isPosBig(min) && isPosBig(max) && min <= n11 && n11 < max;
}
function aInRange(title, n11, min, max) {
  if (!inRange(n11, min, max))
    throw new Error("expected valid " + title + ": " + min + " <= n < " + max + ", got " + n11);
}
function bitLen(n11) {
  let len;
  for (len = 0; n11 > _0n2; n11 >>= _1n2, len += 1)
    ;
  return len;
}
function bitGet(n11, pos) {
  return n11 >> BigInt(pos) & _1n2;
}
function bitSet(n11, pos, value) {
  return n11 | (value ? _1n2 : _0n2) << BigInt(pos);
}
function createHmacDrbg(hashLen, qByteLen, hmacFn) {
  if (typeof hashLen !== "number" || hashLen < 2)
    throw new Error("hashLen must be a number");
  if (typeof qByteLen !== "number" || qByteLen < 2)
    throw new Error("qByteLen must be a number");
  if (typeof hmacFn !== "function")
    throw new Error("hmacFn must be a function");
  let v7 = u8n(hashLen);
  let k7 = u8n(hashLen);
  let i8 = 0;
  const reset = () => {
    v7.fill(1);
    k7.fill(0);
    i8 = 0;
  };
  const h8 = (...b6) => hmacFn(k7, v7, ...b6);
  const reseed = (seed = u8n()) => {
    k7 = h8(u8fr([0]), seed);
    v7 = h8();
    if (seed.length === 0)
      return;
    k7 = h8(u8fr([1]), seed);
    v7 = h8();
  };
  const gen2 = () => {
    if (i8++ >= 1e3)
      throw new Error("drbg: tried 1000 values");
    let len = 0;
    const out = [];
    while (len < qByteLen) {
      v7 = h8();
      const sl = v7.slice();
      out.push(sl);
      len += v7.length;
    }
    return concatBytes2(...out);
  };
  const genUntil = (seed, pred) => {
    reset();
    reseed(seed);
    let res = void 0;
    while (!(res = pred(gen2())))
      reseed();
    reset();
    return res;
  };
  return genUntil;
}
function validateObject(object, validators, optValidators = {}) {
  const checkField = (fieldName, type, isOptional) => {
    const checkVal = validatorFns[type];
    if (typeof checkVal !== "function")
      throw new Error("invalid validator function");
    const val = object[fieldName];
    if (isOptional && val === void 0)
      return;
    if (!checkVal(val, object)) {
      throw new Error("param " + String(fieldName) + " is invalid. Expected " + type + ", got " + val);
    }
  };
  for (const [fieldName, type] of Object.entries(validators))
    checkField(fieldName, type, false);
  for (const [fieldName, type] of Object.entries(optValidators))
    checkField(fieldName, type, true);
  return object;
}
function memoized(fn3) {
  const map = /* @__PURE__ */ new WeakMap();
  return (arg, ...args) => {
    const val = map.get(arg);
    if (val !== void 0)
      return val;
    const computed = fn3(arg, ...args);
    map.set(arg, computed);
    return computed;
  };
}
var _0n2, _1n2, _2n2, hexes2, asciis, isPosBig, bitMask, u8n, u8fr, validatorFns, notImplemented;
var init_utils2 = __esm({
  "node_modules/viem/node_modules/@noble/curves/esm/abstract/utils.js"() {
    _0n2 = /* @__PURE__ */ BigInt(0);
    _1n2 = /* @__PURE__ */ BigInt(1);
    _2n2 = /* @__PURE__ */ BigInt(2);
    hexes2 = /* @__PURE__ */ Array.from({ length: 256 }, (_4, i8) => i8.toString(16).padStart(2, "0"));
    asciis = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
    isPosBig = (n11) => typeof n11 === "bigint" && _0n2 <= n11;
    bitMask = (n11) => (_2n2 << BigInt(n11 - 1)) - _1n2;
    u8n = (data2) => new Uint8Array(data2);
    u8fr = (arr) => Uint8Array.from(arr);
    validatorFns = {
      bigint: (val) => typeof val === "bigint",
      function: (val) => typeof val === "function",
      boolean: (val) => typeof val === "boolean",
      string: (val) => typeof val === "string",
      stringOrUint8Array: (val) => typeof val === "string" || isBytes2(val),
      isSafeInteger: (val) => Number.isSafeInteger(val),
      array: (val) => Array.isArray(val),
      field: (val, object) => object.Fp.isValid(val),
      hash: (val) => typeof val === "function" && Number.isSafeInteger(val.outputLen)
    };
    notImplemented = () => {
      throw new Error("not implemented");
    };
  }
});

// node_modules/viem/node_modules/@noble/curves/esm/abstract/modular.js
function mod(a5, b6) {
  const result = a5 % b6;
  return result >= _0n3 ? result : b6 + result;
}
function pow(num2, power, modulo) {
  if (power < _0n3)
    throw new Error("invalid exponent, negatives unsupported");
  if (modulo <= _0n3)
    throw new Error("invalid modulus");
  if (modulo === _1n3)
    return _0n3;
  let res = _1n3;
  while (power > _0n3) {
    if (power & _1n3)
      res = res * num2 % modulo;
    num2 = num2 * num2 % modulo;
    power >>= _1n3;
  }
  return res;
}
function pow2(x5, power, modulo) {
  let res = x5;
  while (power-- > _0n3) {
    res *= res;
    res %= modulo;
  }
  return res;
}
function invert(number, modulo) {
  if (number === _0n3)
    throw new Error("invert: expected non-zero number");
  if (modulo <= _0n3)
    throw new Error("invert: expected positive modulus, got " + modulo);
  let a5 = mod(number, modulo);
  let b6 = modulo;
  let x5 = _0n3, y7 = _1n3, u4 = _1n3, v7 = _0n3;
  while (a5 !== _0n3) {
    const q2 = b6 / a5;
    const r6 = b6 % a5;
    const m4 = x5 - u4 * q2;
    const n11 = y7 - v7 * q2;
    b6 = a5, a5 = r6, x5 = u4, y7 = v7, u4 = m4, v7 = n11;
  }
  const gcd = b6;
  if (gcd !== _1n3)
    throw new Error("invert: does not exist");
  return mod(x5, modulo);
}
function tonelliShanks(P5) {
  const legendreC = (P5 - _1n3) / _2n3;
  let Q3, S6, Z3;
  for (Q3 = P5 - _1n3, S6 = 0; Q3 % _2n3 === _0n3; Q3 /= _2n3, S6++)
    ;
  for (Z3 = _2n3; Z3 < P5 && pow(Z3, legendreC, P5) !== P5 - _1n3; Z3++) {
    if (Z3 > 1e3)
      throw new Error("Cannot find square root: likely non-prime P");
  }
  if (S6 === 1) {
    const p1div4 = (P5 + _1n3) / _4n;
    return function tonelliFast(Fp, n11) {
      const root = Fp.pow(n11, p1div4);
      if (!Fp.eql(Fp.sqr(root), n11))
        throw new Error("Cannot find square root");
      return root;
    };
  }
  const Q1div2 = (Q3 + _1n3) / _2n3;
  return function tonelliSlow(Fp, n11) {
    if (Fp.pow(n11, legendreC) === Fp.neg(Fp.ONE))
      throw new Error("Cannot find square root");
    let r6 = S6;
    let g4 = Fp.pow(Fp.mul(Fp.ONE, Z3), Q3);
    let x5 = Fp.pow(n11, Q1div2);
    let b6 = Fp.pow(n11, Q3);
    while (!Fp.eql(b6, Fp.ONE)) {
      if (Fp.eql(b6, Fp.ZERO))
        return Fp.ZERO;
      let m4 = 1;
      for (let t22 = Fp.sqr(b6); m4 < r6; m4++) {
        if (Fp.eql(t22, Fp.ONE))
          break;
        t22 = Fp.sqr(t22);
      }
      const ge4 = Fp.pow(g4, _1n3 << BigInt(r6 - m4 - 1));
      g4 = Fp.sqr(ge4);
      x5 = Fp.mul(x5, ge4);
      b6 = Fp.mul(b6, g4);
      r6 = m4;
    }
    return x5;
  };
}
function FpSqrt(P5) {
  if (P5 % _4n === _3n) {
    const p1div4 = (P5 + _1n3) / _4n;
    return function sqrt3mod4(Fp, n11) {
      const root = Fp.pow(n11, p1div4);
      if (!Fp.eql(Fp.sqr(root), n11))
        throw new Error("Cannot find square root");
      return root;
    };
  }
  if (P5 % _8n === _5n) {
    const c1 = (P5 - _5n) / _8n;
    return function sqrt5mod8(Fp, n11) {
      const n22 = Fp.mul(n11, _2n3);
      const v7 = Fp.pow(n22, c1);
      const nv = Fp.mul(n11, v7);
      const i8 = Fp.mul(Fp.mul(nv, _2n3), v7);
      const root = Fp.mul(nv, Fp.sub(i8, Fp.ONE));
      if (!Fp.eql(Fp.sqr(root), n11))
        throw new Error("Cannot find square root");
      return root;
    };
  }
  if (P5 % _16n === _9n) {
  }
  return tonelliShanks(P5);
}
function validateField(field) {
  const initial = {
    ORDER: "bigint",
    MASK: "bigint",
    BYTES: "isSafeInteger",
    BITS: "isSafeInteger"
  };
  const opts = FIELD_FIELDS.reduce((map, val) => {
    map[val] = "function";
    return map;
  }, initial);
  return validateObject(field, opts);
}
function FpPow(f6, num2, power) {
  if (power < _0n3)
    throw new Error("invalid exponent, negatives unsupported");
  if (power === _0n3)
    return f6.ONE;
  if (power === _1n3)
    return num2;
  let p5 = f6.ONE;
  let d6 = num2;
  while (power > _0n3) {
    if (power & _1n3)
      p5 = f6.mul(p5, d6);
    d6 = f6.sqr(d6);
    power >>= _1n3;
  }
  return p5;
}
function FpInvertBatch(f6, nums) {
  const tmp = new Array(nums.length);
  const lastMultiplied = nums.reduce((acc, num2, i8) => {
    if (f6.is0(num2))
      return acc;
    tmp[i8] = acc;
    return f6.mul(acc, num2);
  }, f6.ONE);
  const inverted = f6.inv(lastMultiplied);
  nums.reduceRight((acc, num2, i8) => {
    if (f6.is0(num2))
      return acc;
    tmp[i8] = f6.mul(acc, tmp[i8]);
    return f6.mul(acc, num2);
  }, inverted);
  return tmp;
}
function nLength(n11, nBitLength) {
  const _nBitLength = nBitLength !== void 0 ? nBitLength : n11.toString(2).length;
  const nByteLength = Math.ceil(_nBitLength / 8);
  return { nBitLength: _nBitLength, nByteLength };
}
function Field(ORDER, bitLen2, isLE2 = false, redef = {}) {
  if (ORDER <= _0n3)
    throw new Error("invalid field: expected ORDER > 0, got " + ORDER);
  const { nBitLength: BITS, nByteLength: BYTES } = nLength(ORDER, bitLen2);
  if (BYTES > 2048)
    throw new Error("invalid field: expected ORDER of <= 2048 bytes");
  let sqrtP;
  const f6 = Object.freeze({
    ORDER,
    isLE: isLE2,
    BITS,
    BYTES,
    MASK: bitMask(BITS),
    ZERO: _0n3,
    ONE: _1n3,
    create: (num2) => mod(num2, ORDER),
    isValid: (num2) => {
      if (typeof num2 !== "bigint")
        throw new Error("invalid field element: expected bigint, got " + typeof num2);
      return _0n3 <= num2 && num2 < ORDER;
    },
    is0: (num2) => num2 === _0n3,
    isOdd: (num2) => (num2 & _1n3) === _1n3,
    neg: (num2) => mod(-num2, ORDER),
    eql: (lhs, rhs) => lhs === rhs,
    sqr: (num2) => mod(num2 * num2, ORDER),
    add: (lhs, rhs) => mod(lhs + rhs, ORDER),
    sub: (lhs, rhs) => mod(lhs - rhs, ORDER),
    mul: (lhs, rhs) => mod(lhs * rhs, ORDER),
    pow: (num2, power) => FpPow(f6, num2, power),
    div: (lhs, rhs) => mod(lhs * invert(rhs, ORDER), ORDER),
    // Same as above, but doesn't normalize
    sqrN: (num2) => num2 * num2,
    addN: (lhs, rhs) => lhs + rhs,
    subN: (lhs, rhs) => lhs - rhs,
    mulN: (lhs, rhs) => lhs * rhs,
    inv: (num2) => invert(num2, ORDER),
    sqrt: redef.sqrt || ((n11) => {
      if (!sqrtP)
        sqrtP = FpSqrt(ORDER);
      return sqrtP(f6, n11);
    }),
    invertBatch: (lst) => FpInvertBatch(f6, lst),
    // TODO: do we really need constant cmov?
    // We don't have const-time bigints anyway, so probably will be not very useful
    cmov: (a5, b6, c9) => c9 ? b6 : a5,
    toBytes: (num2) => isLE2 ? numberToBytesLE(num2, BYTES) : numberToBytesBE(num2, BYTES),
    fromBytes: (bytes) => {
      if (bytes.length !== BYTES)
        throw new Error("Field.fromBytes: expected " + BYTES + " bytes, got " + bytes.length);
      return isLE2 ? bytesToNumberLE(bytes) : bytesToNumberBE(bytes);
    }
  });
  return Object.freeze(f6);
}
function getFieldBytesLength(fieldOrder) {
  if (typeof fieldOrder !== "bigint")
    throw new Error("field order must be bigint");
  const bitLength = fieldOrder.toString(2).length;
  return Math.ceil(bitLength / 8);
}
function getMinHashLength(fieldOrder) {
  const length2 = getFieldBytesLength(fieldOrder);
  return length2 + Math.ceil(length2 / 2);
}
function mapHashToField(key, fieldOrder, isLE2 = false) {
  const len = key.length;
  const fieldLen = getFieldBytesLength(fieldOrder);
  const minLen = getMinHashLength(fieldOrder);
  if (len < 16 || len < minLen || len > 1024)
    throw new Error("expected " + minLen + "-1024 bytes of input, got " + len);
  const num2 = isLE2 ? bytesToNumberLE(key) : bytesToNumberBE(key);
  const reduced = mod(num2, fieldOrder - _1n3) + _1n3;
  return isLE2 ? numberToBytesLE(reduced, fieldLen) : numberToBytesBE(reduced, fieldLen);
}
var _0n3, _1n3, _2n3, _3n, _4n, _5n, _8n, _9n, _16n, FIELD_FIELDS;
var init_modular = __esm({
  "node_modules/viem/node_modules/@noble/curves/esm/abstract/modular.js"() {
    init_utils2();
    _0n3 = BigInt(0);
    _1n3 = BigInt(1);
    _2n3 = /* @__PURE__ */ BigInt(2);
    _3n = /* @__PURE__ */ BigInt(3);
    _4n = /* @__PURE__ */ BigInt(4);
    _5n = /* @__PURE__ */ BigInt(5);
    _8n = /* @__PURE__ */ BigInt(8);
    _9n = /* @__PURE__ */ BigInt(9);
    _16n = /* @__PURE__ */ BigInt(16);
    FIELD_FIELDS = [
      "create",
      "isValid",
      "is0",
      "neg",
      "inv",
      "sqrt",
      "sqr",
      "eql",
      "add",
      "sub",
      "mul",
      "pow",
      "div",
      "addN",
      "subN",
      "mulN",
      "sqrN"
    ];
  }
});

// node_modules/viem/node_modules/@noble/curves/esm/abstract/curve.js
function constTimeNegate(condition, item) {
  const neg = item.negate();
  return condition ? neg : item;
}
function validateW(W3, bits) {
  if (!Number.isSafeInteger(W3) || W3 <= 0 || W3 > bits)
    throw new Error("invalid window size, expected [1.." + bits + "], got W=" + W3);
}
function calcWOpts(W3, bits) {
  validateW(W3, bits);
  const windows = Math.ceil(bits / W3) + 1;
  const windowSize = 2 ** (W3 - 1);
  return { windows, windowSize };
}
function validateMSMPoints(points, c9) {
  if (!Array.isArray(points))
    throw new Error("array expected");
  points.forEach((p5, i8) => {
    if (!(p5 instanceof c9))
      throw new Error("invalid point at index " + i8);
  });
}
function validateMSMScalars(scalars, field) {
  if (!Array.isArray(scalars))
    throw new Error("array of scalars expected");
  scalars.forEach((s8, i8) => {
    if (!field.isValid(s8))
      throw new Error("invalid scalar at index " + i8);
  });
}
function getW(P5) {
  return pointWindowSizes.get(P5) || 1;
}
function wNAF(c9, bits) {
  return {
    constTimeNegate,
    hasPrecomputes(elm) {
      return getW(elm) !== 1;
    },
    // non-const time multiplication ladder
    unsafeLadder(elm, n11, p5 = c9.ZERO) {
      let d6 = elm;
      while (n11 > _0n4) {
        if (n11 & _1n4)
          p5 = p5.add(d6);
        d6 = d6.double();
        n11 >>= _1n4;
      }
      return p5;
    },
    /**
     * Creates a wNAF precomputation window. Used for caching.
     * Default window size is set by `utils.precompute()` and is equal to 8.
     * Number of precomputed points depends on the curve size:
     * 2^(𝑊−1) * (Math.ceil(𝑛 / 𝑊) + 1), where:
     * - 𝑊 is the window size
     * - 𝑛 is the bitlength of the curve order.
     * For a 256-bit curve and window size 8, the number of precomputed points is 128 * 33 = 4224.
     * @param elm Point instance
     * @param W window size
     * @returns precomputed point tables flattened to a single array
     */
    precomputeWindow(elm, W3) {
      const { windows, windowSize } = calcWOpts(W3, bits);
      const points = [];
      let p5 = elm;
      let base3 = p5;
      for (let window2 = 0; window2 < windows; window2++) {
        base3 = p5;
        points.push(base3);
        for (let i8 = 1; i8 < windowSize; i8++) {
          base3 = base3.add(p5);
          points.push(base3);
        }
        p5 = base3.double();
      }
      return points;
    },
    /**
     * Implements ec multiplication using precomputed tables and w-ary non-adjacent form.
     * @param W window size
     * @param precomputes precomputed tables
     * @param n scalar (we don't check here, but should be less than curve order)
     * @returns real and fake (for const-time) points
     */
    wNAF(W3, precomputes, n11) {
      const { windows, windowSize } = calcWOpts(W3, bits);
      let p5 = c9.ZERO;
      let f6 = c9.BASE;
      const mask = BigInt(2 ** W3 - 1);
      const maxNumber = 2 ** W3;
      const shiftBy = BigInt(W3);
      for (let window2 = 0; window2 < windows; window2++) {
        const offset = window2 * windowSize;
        let wbits = Number(n11 & mask);
        n11 >>= shiftBy;
        if (wbits > windowSize) {
          wbits -= maxNumber;
          n11 += _1n4;
        }
        const offset1 = offset;
        const offset2 = offset + Math.abs(wbits) - 1;
        const cond1 = window2 % 2 !== 0;
        const cond2 = wbits < 0;
        if (wbits === 0) {
          f6 = f6.add(constTimeNegate(cond1, precomputes[offset1]));
        } else {
          p5 = p5.add(constTimeNegate(cond2, precomputes[offset2]));
        }
      }
      return { p: p5, f: f6 };
    },
    /**
     * Implements ec unsafe (non const-time) multiplication using precomputed tables and w-ary non-adjacent form.
     * @param W window size
     * @param precomputes precomputed tables
     * @param n scalar (we don't check here, but should be less than curve order)
     * @param acc accumulator point to add result of multiplication
     * @returns point
     */
    wNAFUnsafe(W3, precomputes, n11, acc = c9.ZERO) {
      const { windows, windowSize } = calcWOpts(W3, bits);
      const mask = BigInt(2 ** W3 - 1);
      const maxNumber = 2 ** W3;
      const shiftBy = BigInt(W3);
      for (let window2 = 0; window2 < windows; window2++) {
        const offset = window2 * windowSize;
        if (n11 === _0n4)
          break;
        let wbits = Number(n11 & mask);
        n11 >>= shiftBy;
        if (wbits > windowSize) {
          wbits -= maxNumber;
          n11 += _1n4;
        }
        if (wbits === 0)
          continue;
        let curr = precomputes[offset + Math.abs(wbits) - 1];
        if (wbits < 0)
          curr = curr.negate();
        acc = acc.add(curr);
      }
      return acc;
    },
    getPrecomputes(W3, P5, transform) {
      let comp = pointPrecomputes.get(P5);
      if (!comp) {
        comp = this.precomputeWindow(P5, W3);
        if (W3 !== 1)
          pointPrecomputes.set(P5, transform(comp));
      }
      return comp;
    },
    wNAFCached(P5, n11, transform) {
      const W3 = getW(P5);
      return this.wNAF(W3, this.getPrecomputes(W3, P5, transform), n11);
    },
    wNAFCachedUnsafe(P5, n11, transform, prev) {
      const W3 = getW(P5);
      if (W3 === 1)
        return this.unsafeLadder(P5, n11, prev);
      return this.wNAFUnsafe(W3, this.getPrecomputes(W3, P5, transform), n11, prev);
    },
    // We calculate precomputes for elliptic curve point multiplication
    // using windowed method. This specifies window size and
    // stores precomputed values. Usually only base point would be precomputed.
    setWindowSize(P5, W3) {
      validateW(W3, bits);
      pointWindowSizes.set(P5, W3);
      pointPrecomputes.delete(P5);
    }
  };
}
function pippenger(c9, fieldN, points, scalars) {
  validateMSMPoints(points, c9);
  validateMSMScalars(scalars, fieldN);
  if (points.length !== scalars.length)
    throw new Error("arrays of points and scalars must have equal length");
  const zero = c9.ZERO;
  const wbits = bitLen(BigInt(points.length));
  const windowSize = wbits > 12 ? wbits - 3 : wbits > 4 ? wbits - 2 : wbits ? 2 : 1;
  const MASK = (1 << windowSize) - 1;
  const buckets = new Array(MASK + 1).fill(zero);
  const lastBits = Math.floor((fieldN.BITS - 1) / windowSize) * windowSize;
  let sum = zero;
  for (let i8 = lastBits; i8 >= 0; i8 -= windowSize) {
    buckets.fill(zero);
    for (let j3 = 0; j3 < scalars.length; j3++) {
      const scalar = scalars[j3];
      const wbits2 = Number(scalar >> BigInt(i8) & BigInt(MASK));
      buckets[wbits2] = buckets[wbits2].add(points[j3]);
    }
    let resI = zero;
    for (let j3 = buckets.length - 1, sumI = zero; j3 > 0; j3--) {
      sumI = sumI.add(buckets[j3]);
      resI = resI.add(sumI);
    }
    sum = sum.add(resI);
    if (i8 !== 0)
      for (let j3 = 0; j3 < windowSize; j3++)
        sum = sum.double();
  }
  return sum;
}
function validateBasic(curve) {
  validateField(curve.Fp);
  validateObject(curve, {
    n: "bigint",
    h: "bigint",
    Gx: "field",
    Gy: "field"
  }, {
    nBitLength: "isSafeInteger",
    nByteLength: "isSafeInteger"
  });
  return Object.freeze({
    ...nLength(curve.n, curve.nBitLength),
    ...curve,
    ...{ p: curve.Fp.ORDER }
  });
}
var _0n4, _1n4, pointPrecomputes, pointWindowSizes;
var init_curve = __esm({
  "node_modules/viem/node_modules/@noble/curves/esm/abstract/curve.js"() {
    init_modular();
    init_utils2();
    _0n4 = BigInt(0);
    _1n4 = BigInt(1);
    pointPrecomputes = /* @__PURE__ */ new WeakMap();
    pointWindowSizes = /* @__PURE__ */ new WeakMap();
  }
});

// node_modules/viem/node_modules/@noble/curves/esm/abstract/weierstrass.js
function validateSigVerOpts(opts) {
  if (opts.lowS !== void 0)
    abool("lowS", opts.lowS);
  if (opts.prehash !== void 0)
    abool("prehash", opts.prehash);
}
function validatePointOpts(curve) {
  const opts = validateBasic(curve);
  validateObject(opts, {
    a: "field",
    b: "field"
  }, {
    allowedPrivateKeyLengths: "array",
    wrapPrivateKey: "boolean",
    isTorsionFree: "function",
    clearCofactor: "function",
    allowInfinityPoint: "boolean",
    fromBytes: "function",
    toBytes: "function"
  });
  const { endo, Fp, a: a5 } = opts;
  if (endo) {
    if (!Fp.eql(a5, Fp.ZERO)) {
      throw new Error("invalid endomorphism, can only be defined for Koblitz curves that have a=0");
    }
    if (typeof endo !== "object" || typeof endo.beta !== "bigint" || typeof endo.splitScalar !== "function") {
      throw new Error("invalid endomorphism, expected beta: bigint and splitScalar: function");
    }
  }
  return Object.freeze({ ...opts });
}
function weierstrassPoints(opts) {
  const CURVE = validatePointOpts(opts);
  const { Fp } = CURVE;
  const Fn4 = Field(CURVE.n, CURVE.nBitLength);
  const toBytes3 = CURVE.toBytes || ((_c2, point, _isCompressed) => {
    const a5 = point.toAffine();
    return concatBytes2(Uint8Array.from([4]), Fp.toBytes(a5.x), Fp.toBytes(a5.y));
  });
  const fromBytes = CURVE.fromBytes || ((bytes) => {
    const tail = bytes.subarray(1);
    const x5 = Fp.fromBytes(tail.subarray(0, Fp.BYTES));
    const y7 = Fp.fromBytes(tail.subarray(Fp.BYTES, 2 * Fp.BYTES));
    return { x: x5, y: y7 };
  });
  function weierstrassEquation(x5) {
    const { a: a5, b: b6 } = CURVE;
    const x22 = Fp.sqr(x5);
    const x32 = Fp.mul(x22, x5);
    return Fp.add(Fp.add(x32, Fp.mul(x5, a5)), b6);
  }
  if (!Fp.eql(Fp.sqr(CURVE.Gy), weierstrassEquation(CURVE.Gx)))
    throw new Error("bad generator point: equation left != right");
  function isWithinCurveOrder(num2) {
    return inRange(num2, _1n5, CURVE.n);
  }
  function normPrivateKeyToScalar(key) {
    const { allowedPrivateKeyLengths: lengths, nByteLength, wrapPrivateKey, n: N12 } = CURVE;
    if (lengths && typeof key !== "bigint") {
      if (isBytes2(key))
        key = bytesToHex2(key);
      if (typeof key !== "string" || !lengths.includes(key.length))
        throw new Error("invalid private key");
      key = key.padStart(nByteLength * 2, "0");
    }
    let num2;
    try {
      num2 = typeof key === "bigint" ? key : bytesToNumberBE(ensureBytes("private key", key, nByteLength));
    } catch (error) {
      throw new Error("invalid private key, expected hex or " + nByteLength + " bytes, got " + typeof key);
    }
    if (wrapPrivateKey)
      num2 = mod(num2, N12);
    aInRange("private key", num2, _1n5, N12);
    return num2;
  }
  function assertPrjPoint(other) {
    if (!(other instanceof Point2))
      throw new Error("ProjectivePoint expected");
  }
  const toAffineMemo = memoized((p5, iz) => {
    const { px: x5, py: y7, pz: z5 } = p5;
    if (Fp.eql(z5, Fp.ONE))
      return { x: x5, y: y7 };
    const is0 = p5.is0();
    if (iz == null)
      iz = is0 ? Fp.ONE : Fp.inv(z5);
    const ax = Fp.mul(x5, iz);
    const ay = Fp.mul(y7, iz);
    const zz = Fp.mul(z5, iz);
    if (is0)
      return { x: Fp.ZERO, y: Fp.ZERO };
    if (!Fp.eql(zz, Fp.ONE))
      throw new Error("invZ was invalid");
    return { x: ax, y: ay };
  });
  const assertValidMemo = memoized((p5) => {
    if (p5.is0()) {
      if (CURVE.allowInfinityPoint && !Fp.is0(p5.py))
        return;
      throw new Error("bad point: ZERO");
    }
    const { x: x5, y: y7 } = p5.toAffine();
    if (!Fp.isValid(x5) || !Fp.isValid(y7))
      throw new Error("bad point: x or y not FE");
    const left = Fp.sqr(y7);
    const right = weierstrassEquation(x5);
    if (!Fp.eql(left, right))
      throw new Error("bad point: equation left != right");
    if (!p5.isTorsionFree())
      throw new Error("bad point: not in prime-order subgroup");
    return true;
  });
  class Point2 {
    constructor(px, py, pz) {
      this.px = px;
      this.py = py;
      this.pz = pz;
      if (px == null || !Fp.isValid(px))
        throw new Error("x required");
      if (py == null || !Fp.isValid(py))
        throw new Error("y required");
      if (pz == null || !Fp.isValid(pz))
        throw new Error("z required");
      Object.freeze(this);
    }
    // Does not validate if the point is on-curve.
    // Use fromHex instead, or call assertValidity() later.
    static fromAffine(p5) {
      const { x: x5, y: y7 } = p5 || {};
      if (!p5 || !Fp.isValid(x5) || !Fp.isValid(y7))
        throw new Error("invalid affine point");
      if (p5 instanceof Point2)
        throw new Error("projective point not allowed");
      const is0 = (i8) => Fp.eql(i8, Fp.ZERO);
      if (is0(x5) && is0(y7))
        return Point2.ZERO;
      return new Point2(x5, y7, Fp.ONE);
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    /**
     * Takes a bunch of Projective Points but executes only one
     * inversion on all of them. Inversion is very slow operation,
     * so this improves performance massively.
     * Optimization: converts a list of projective points to a list of identical points with Z=1.
     */
    static normalizeZ(points) {
      const toInv = Fp.invertBatch(points.map((p5) => p5.pz));
      return points.map((p5, i8) => p5.toAffine(toInv[i8])).map(Point2.fromAffine);
    }
    /**
     * Converts hash string or Uint8Array to Point.
     * @param hex short/long ECDSA hex
     */
    static fromHex(hex) {
      const P5 = Point2.fromAffine(fromBytes(ensureBytes("pointHex", hex)));
      P5.assertValidity();
      return P5;
    }
    // Multiplies generator point by privateKey.
    static fromPrivateKey(privateKey) {
      return Point2.BASE.multiply(normPrivateKeyToScalar(privateKey));
    }
    // Multiscalar Multiplication
    static msm(points, scalars) {
      return pippenger(Point2, Fn4, points, scalars);
    }
    // "Private method", don't use it directly
    _setWindowSize(windowSize) {
      wnaf.setWindowSize(this, windowSize);
    }
    // A point on curve is valid if it conforms to equation.
    assertValidity() {
      assertValidMemo(this);
    }
    hasEvenY() {
      const { y: y7 } = this.toAffine();
      if (Fp.isOdd)
        return !Fp.isOdd(y7);
      throw new Error("Field doesn't support isOdd");
    }
    /**
     * Compare one point to another.
     */
    equals(other) {
      assertPrjPoint(other);
      const { px: X1, py: Y1, pz: Z1 } = this;
      const { px: X2, py: Y22, pz: Z22 } = other;
      const U1 = Fp.eql(Fp.mul(X1, Z22), Fp.mul(X2, Z1));
      const U22 = Fp.eql(Fp.mul(Y1, Z22), Fp.mul(Y22, Z1));
      return U1 && U22;
    }
    /**
     * Flips point to one corresponding to (x, -y) in Affine coordinates.
     */
    negate() {
      return new Point2(this.px, Fp.neg(this.py), this.pz);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { a: a5, b: b6 } = CURVE;
      const b32 = Fp.mul(b6, _3n2);
      const { px: X1, py: Y1, pz: Z1 } = this;
      let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
      let t0 = Fp.mul(X1, X1);
      let t1 = Fp.mul(Y1, Y1);
      let t22 = Fp.mul(Z1, Z1);
      let t32 = Fp.mul(X1, Y1);
      t32 = Fp.add(t32, t32);
      Z3 = Fp.mul(X1, Z1);
      Z3 = Fp.add(Z3, Z3);
      X3 = Fp.mul(a5, Z3);
      Y3 = Fp.mul(b32, t22);
      Y3 = Fp.add(X3, Y3);
      X3 = Fp.sub(t1, Y3);
      Y3 = Fp.add(t1, Y3);
      Y3 = Fp.mul(X3, Y3);
      X3 = Fp.mul(t32, X3);
      Z3 = Fp.mul(b32, Z3);
      t22 = Fp.mul(a5, t22);
      t32 = Fp.sub(t0, t22);
      t32 = Fp.mul(a5, t32);
      t32 = Fp.add(t32, Z3);
      Z3 = Fp.add(t0, t0);
      t0 = Fp.add(Z3, t0);
      t0 = Fp.add(t0, t22);
      t0 = Fp.mul(t0, t32);
      Y3 = Fp.add(Y3, t0);
      t22 = Fp.mul(Y1, Z1);
      t22 = Fp.add(t22, t22);
      t0 = Fp.mul(t22, t32);
      X3 = Fp.sub(X3, t0);
      Z3 = Fp.mul(t22, t1);
      Z3 = Fp.add(Z3, Z3);
      Z3 = Fp.add(Z3, Z3);
      return new Point2(X3, Y3, Z3);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(other) {
      assertPrjPoint(other);
      const { px: X1, py: Y1, pz: Z1 } = this;
      const { px: X2, py: Y22, pz: Z22 } = other;
      let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
      const a5 = CURVE.a;
      const b32 = Fp.mul(CURVE.b, _3n2);
      let t0 = Fp.mul(X1, X2);
      let t1 = Fp.mul(Y1, Y22);
      let t22 = Fp.mul(Z1, Z22);
      let t32 = Fp.add(X1, Y1);
      let t42 = Fp.add(X2, Y22);
      t32 = Fp.mul(t32, t42);
      t42 = Fp.add(t0, t1);
      t32 = Fp.sub(t32, t42);
      t42 = Fp.add(X1, Z1);
      let t52 = Fp.add(X2, Z22);
      t42 = Fp.mul(t42, t52);
      t52 = Fp.add(t0, t22);
      t42 = Fp.sub(t42, t52);
      t52 = Fp.add(Y1, Z1);
      X3 = Fp.add(Y22, Z22);
      t52 = Fp.mul(t52, X3);
      X3 = Fp.add(t1, t22);
      t52 = Fp.sub(t52, X3);
      Z3 = Fp.mul(a5, t42);
      X3 = Fp.mul(b32, t22);
      Z3 = Fp.add(X3, Z3);
      X3 = Fp.sub(t1, Z3);
      Z3 = Fp.add(t1, Z3);
      Y3 = Fp.mul(X3, Z3);
      t1 = Fp.add(t0, t0);
      t1 = Fp.add(t1, t0);
      t22 = Fp.mul(a5, t22);
      t42 = Fp.mul(b32, t42);
      t1 = Fp.add(t1, t22);
      t22 = Fp.sub(t0, t22);
      t22 = Fp.mul(a5, t22);
      t42 = Fp.add(t42, t22);
      t0 = Fp.mul(t1, t42);
      Y3 = Fp.add(Y3, t0);
      t0 = Fp.mul(t52, t42);
      X3 = Fp.mul(t32, X3);
      X3 = Fp.sub(X3, t0);
      t0 = Fp.mul(t32, t1);
      Z3 = Fp.mul(t52, Z3);
      Z3 = Fp.add(Z3, t0);
      return new Point2(X3, Y3, Z3);
    }
    subtract(other) {
      return this.add(other.negate());
    }
    is0() {
      return this.equals(Point2.ZERO);
    }
    wNAF(n11) {
      return wnaf.wNAFCached(this, n11, Point2.normalizeZ);
    }
    /**
     * Non-constant-time multiplication. Uses double-and-add algorithm.
     * It's faster, but should only be used when you don't care about
     * an exposed private key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(sc2) {
      const { endo, n: N12 } = CURVE;
      aInRange("scalar", sc2, _0n5, N12);
      const I4 = Point2.ZERO;
      if (sc2 === _0n5)
        return I4;
      if (this.is0() || sc2 === _1n5)
        return this;
      if (!endo || wnaf.hasPrecomputes(this))
        return wnaf.wNAFCachedUnsafe(this, sc2, Point2.normalizeZ);
      let { k1neg, k1, k2neg, k2: k22 } = endo.splitScalar(sc2);
      let k1p = I4;
      let k2p = I4;
      let d6 = this;
      while (k1 > _0n5 || k22 > _0n5) {
        if (k1 & _1n5)
          k1p = k1p.add(d6);
        if (k22 & _1n5)
          k2p = k2p.add(d6);
        d6 = d6.double();
        k1 >>= _1n5;
        k22 >>= _1n5;
      }
      if (k1neg)
        k1p = k1p.negate();
      if (k2neg)
        k2p = k2p.negate();
      k2p = new Point2(Fp.mul(k2p.px, endo.beta), k2p.py, k2p.pz);
      return k1p.add(k2p);
    }
    /**
     * Constant time multiplication.
     * Uses wNAF method. Windowed method may be 10% faster,
     * but takes 2x longer to generate and consumes 2x memory.
     * Uses precomputes when available.
     * Uses endomorphism for Koblitz curves.
     * @param scalar by which the point would be multiplied
     * @returns New point
     */
    multiply(scalar) {
      const { endo, n: N12 } = CURVE;
      aInRange("scalar", scalar, _1n5, N12);
      let point, fake;
      if (endo) {
        const { k1neg, k1, k2neg, k2: k22 } = endo.splitScalar(scalar);
        let { p: k1p, f: f1p } = this.wNAF(k1);
        let { p: k2p, f: f2p } = this.wNAF(k22);
        k1p = wnaf.constTimeNegate(k1neg, k1p);
        k2p = wnaf.constTimeNegate(k2neg, k2p);
        k2p = new Point2(Fp.mul(k2p.px, endo.beta), k2p.py, k2p.pz);
        point = k1p.add(k2p);
        fake = f1p.add(f2p);
      } else {
        const { p: p5, f: f6 } = this.wNAF(scalar);
        point = p5;
        fake = f6;
      }
      return Point2.normalizeZ([point, fake])[0];
    }
    /**
     * Efficiently calculate `aP + bQ`. Unsafe, can expose private key, if used incorrectly.
     * Not using Strauss-Shamir trick: precomputation tables are faster.
     * The trick could be useful if both P and Q are not G (not in our case).
     * @returns non-zero affine point
     */
    multiplyAndAddUnsafe(Q3, a5, b6) {
      const G4 = Point2.BASE;
      const mul = (P5, a6) => a6 === _0n5 || a6 === _1n5 || !P5.equals(G4) ? P5.multiplyUnsafe(a6) : P5.multiply(a6);
      const sum = mul(this, a5).add(mul(Q3, b6));
      return sum.is0() ? void 0 : sum;
    }
    // Converts Projective point to affine (x, y) coordinates.
    // Can accept precomputed Z^-1 - for example, from invertBatch.
    // (x, y, z) ∋ (x=x/z, y=y/z)
    toAffine(iz) {
      return toAffineMemo(this, iz);
    }
    isTorsionFree() {
      const { h: cofactor, isTorsionFree } = CURVE;
      if (cofactor === _1n5)
        return true;
      if (isTorsionFree)
        return isTorsionFree(Point2, this);
      throw new Error("isTorsionFree() has not been declared for the elliptic curve");
    }
    clearCofactor() {
      const { h: cofactor, clearCofactor } = CURVE;
      if (cofactor === _1n5)
        return this;
      if (clearCofactor)
        return clearCofactor(Point2, this);
      return this.multiplyUnsafe(CURVE.h);
    }
    toRawBytes(isCompressed = true) {
      abool("isCompressed", isCompressed);
      this.assertValidity();
      return toBytes3(Point2, this, isCompressed);
    }
    toHex(isCompressed = true) {
      abool("isCompressed", isCompressed);
      return bytesToHex2(this.toRawBytes(isCompressed));
    }
  }
  Point2.BASE = new Point2(CURVE.Gx, CURVE.Gy, Fp.ONE);
  Point2.ZERO = new Point2(Fp.ZERO, Fp.ONE, Fp.ZERO);
  const _bits = CURVE.nBitLength;
  const wnaf = wNAF(Point2, CURVE.endo ? Math.ceil(_bits / 2) : _bits);
  return {
    CURVE,
    ProjectivePoint: Point2,
    normPrivateKeyToScalar,
    weierstrassEquation,
    isWithinCurveOrder
  };
}
function validateOpts(curve) {
  const opts = validateBasic(curve);
  validateObject(opts, {
    hash: "hash",
    hmac: "function",
    randomBytes: "function"
  }, {
    bits2int: "function",
    bits2int_modN: "function",
    lowS: "boolean"
  });
  return Object.freeze({ lowS: true, ...opts });
}
function weierstrass(curveDef) {
  const CURVE = validateOpts(curveDef);
  const { Fp, n: CURVE_ORDER } = CURVE;
  const compressedLen = Fp.BYTES + 1;
  const uncompressedLen = 2 * Fp.BYTES + 1;
  function modN2(a5) {
    return mod(a5, CURVE_ORDER);
  }
  function invN(a5) {
    return invert(a5, CURVE_ORDER);
  }
  const { ProjectivePoint: Point2, normPrivateKeyToScalar, weierstrassEquation, isWithinCurveOrder } = weierstrassPoints({
    ...CURVE,
    toBytes(_c2, point, isCompressed) {
      const a5 = point.toAffine();
      const x5 = Fp.toBytes(a5.x);
      const cat = concatBytes2;
      abool("isCompressed", isCompressed);
      if (isCompressed) {
        return cat(Uint8Array.from([point.hasEvenY() ? 2 : 3]), x5);
      } else {
        return cat(Uint8Array.from([4]), x5, Fp.toBytes(a5.y));
      }
    },
    fromBytes(bytes) {
      const len = bytes.length;
      const head = bytes[0];
      const tail = bytes.subarray(1);
      if (len === compressedLen && (head === 2 || head === 3)) {
        const x5 = bytesToNumberBE(tail);
        if (!inRange(x5, _1n5, Fp.ORDER))
          throw new Error("Point is not on curve");
        const y22 = weierstrassEquation(x5);
        let y7;
        try {
          y7 = Fp.sqrt(y22);
        } catch (sqrtError) {
          const suffix = sqrtError instanceof Error ? ": " + sqrtError.message : "";
          throw new Error("Point is not on curve" + suffix);
        }
        const isYOdd = (y7 & _1n5) === _1n5;
        const isHeadOdd = (head & 1) === 1;
        if (isHeadOdd !== isYOdd)
          y7 = Fp.neg(y7);
        return { x: x5, y: y7 };
      } else if (len === uncompressedLen && head === 4) {
        const x5 = Fp.fromBytes(tail.subarray(0, Fp.BYTES));
        const y7 = Fp.fromBytes(tail.subarray(Fp.BYTES, 2 * Fp.BYTES));
        return { x: x5, y: y7 };
      } else {
        const cl = compressedLen;
        const ul = uncompressedLen;
        throw new Error("invalid Point, expected length of " + cl + ", or uncompressed " + ul + ", got " + len);
      }
    }
  });
  const numToNByteStr = (num2) => bytesToHex2(numberToBytesBE(num2, CURVE.nByteLength));
  function isBiggerThanHalfOrder(number) {
    const HALF = CURVE_ORDER >> _1n5;
    return number > HALF;
  }
  function normalizeS(s8) {
    return isBiggerThanHalfOrder(s8) ? modN2(-s8) : s8;
  }
  const slcNum = (b6, from3, to4) => bytesToNumberBE(b6.slice(from3, to4));
  class Signature {
    constructor(r6, s8, recovery) {
      this.r = r6;
      this.s = s8;
      this.recovery = recovery;
      this.assertValidity();
    }
    // pair (bytes of r, bytes of s)
    static fromCompact(hex) {
      const l12 = CURVE.nByteLength;
      hex = ensureBytes("compactSignature", hex, l12 * 2);
      return new Signature(slcNum(hex, 0, l12), slcNum(hex, l12, 2 * l12));
    }
    // DER encoded ECDSA signature
    // https://bitcoin.stackexchange.com/questions/57644/what-are-the-parts-of-a-bitcoin-transaction-input-script
    static fromDER(hex) {
      const { r: r6, s: s8 } = DER.toSig(ensureBytes("DER", hex));
      return new Signature(r6, s8);
    }
    assertValidity() {
      aInRange("r", this.r, _1n5, CURVE_ORDER);
      aInRange("s", this.s, _1n5, CURVE_ORDER);
    }
    addRecoveryBit(recovery) {
      return new Signature(this.r, this.s, recovery);
    }
    recoverPublicKey(msgHash) {
      const { r: r6, s: s8, recovery: rec } = this;
      const h8 = bits2int_modN(ensureBytes("msgHash", msgHash));
      if (rec == null || ![0, 1, 2, 3].includes(rec))
        throw new Error("recovery id invalid");
      const radj = rec === 2 || rec === 3 ? r6 + CURVE.n : r6;
      if (radj >= Fp.ORDER)
        throw new Error("recovery id 2 or 3 invalid");
      const prefix = (rec & 1) === 0 ? "02" : "03";
      const R4 = Point2.fromHex(prefix + numToNByteStr(radj));
      const ir4 = invN(radj);
      const u1 = modN2(-h8 * ir4);
      const u22 = modN2(s8 * ir4);
      const Q3 = Point2.BASE.multiplyAndAddUnsafe(R4, u1, u22);
      if (!Q3)
        throw new Error("point at infinify");
      Q3.assertValidity();
      return Q3;
    }
    // Signatures should be low-s, to prevent malleability.
    hasHighS() {
      return isBiggerThanHalfOrder(this.s);
    }
    normalizeS() {
      return this.hasHighS() ? new Signature(this.r, modN2(-this.s), this.recovery) : this;
    }
    // DER-encoded
    toDERRawBytes() {
      return hexToBytes2(this.toDERHex());
    }
    toDERHex() {
      return DER.hexFromSig({ r: this.r, s: this.s });
    }
    // padded bytes of r, then padded bytes of s
    toCompactRawBytes() {
      return hexToBytes2(this.toCompactHex());
    }
    toCompactHex() {
      return numToNByteStr(this.r) + numToNByteStr(this.s);
    }
  }
  const utils = {
    isValidPrivateKey(privateKey) {
      try {
        normPrivateKeyToScalar(privateKey);
        return true;
      } catch (error) {
        return false;
      }
    },
    normPrivateKeyToScalar,
    /**
     * Produces cryptographically secure private key from random of size
     * (groupLen + ceil(groupLen / 2)) with modulo bias being negligible.
     */
    randomPrivateKey: () => {
      const length2 = getMinHashLength(CURVE.n);
      return mapHashToField(CURVE.randomBytes(length2), CURVE.n);
    },
    /**
     * Creates precompute table for an arbitrary EC point. Makes point "cached".
     * Allows to massively speed-up `point.multiply(scalar)`.
     * @returns cached point
     * @example
     * const fast = utils.precompute(8, ProjectivePoint.fromHex(someonesPubKey));
     * fast.multiply(privKey); // much faster ECDH now
     */
    precompute(windowSize = 8, point = Point2.BASE) {
      point._setWindowSize(windowSize);
      point.multiply(BigInt(3));
      return point;
    }
  };
  function getPublicKey(privateKey, isCompressed = true) {
    return Point2.fromPrivateKey(privateKey).toRawBytes(isCompressed);
  }
  function isProbPub(item) {
    const arr = isBytes2(item);
    const str = typeof item === "string";
    const len = (arr || str) && item.length;
    if (arr)
      return len === compressedLen || len === uncompressedLen;
    if (str)
      return len === 2 * compressedLen || len === 2 * uncompressedLen;
    if (item instanceof Point2)
      return true;
    return false;
  }
  function getSharedSecret(privateA, publicB, isCompressed = true) {
    if (isProbPub(privateA))
      throw new Error("first arg must be private key");
    if (!isProbPub(publicB))
      throw new Error("second arg must be public key");
    const b6 = Point2.fromHex(publicB);
    return b6.multiply(normPrivateKeyToScalar(privateA)).toRawBytes(isCompressed);
  }
  const bits2int = CURVE.bits2int || function(bytes) {
    if (bytes.length > 8192)
      throw new Error("input is too large");
    const num2 = bytesToNumberBE(bytes);
    const delta = bytes.length * 8 - CURVE.nBitLength;
    return delta > 0 ? num2 >> BigInt(delta) : num2;
  };
  const bits2int_modN = CURVE.bits2int_modN || function(bytes) {
    return modN2(bits2int(bytes));
  };
  const ORDER_MASK = bitMask(CURVE.nBitLength);
  function int2octets(num2) {
    aInRange("num < 2^" + CURVE.nBitLength, num2, _0n5, ORDER_MASK);
    return numberToBytesBE(num2, CURVE.nByteLength);
  }
  function prepSig(msgHash, privateKey, opts = defaultSigOpts) {
    if (["recovered", "canonical"].some((k7) => k7 in opts))
      throw new Error("sign() legacy options not supported");
    const { hash, randomBytes: randomBytes2 } = CURVE;
    let { lowS, prehash, extraEntropy: ent } = opts;
    if (lowS == null)
      lowS = true;
    msgHash = ensureBytes("msgHash", msgHash);
    validateSigVerOpts(opts);
    if (prehash)
      msgHash = ensureBytes("prehashed msgHash", hash(msgHash));
    const h1int = bits2int_modN(msgHash);
    const d6 = normPrivateKeyToScalar(privateKey);
    const seedArgs = [int2octets(d6), int2octets(h1int)];
    if (ent != null && ent !== false) {
      const e10 = ent === true ? randomBytes2(Fp.BYTES) : ent;
      seedArgs.push(ensureBytes("extraEntropy", e10));
    }
    const seed = concatBytes2(...seedArgs);
    const m4 = h1int;
    function k2sig(kBytes) {
      const k7 = bits2int(kBytes);
      if (!isWithinCurveOrder(k7))
        return;
      const ik = invN(k7);
      const q2 = Point2.BASE.multiply(k7).toAffine();
      const r6 = modN2(q2.x);
      if (r6 === _0n5)
        return;
      const s8 = modN2(ik * modN2(m4 + r6 * d6));
      if (s8 === _0n5)
        return;
      let recovery = (q2.x === r6 ? 0 : 2) | Number(q2.y & _1n5);
      let normS = s8;
      if (lowS && isBiggerThanHalfOrder(s8)) {
        normS = normalizeS(s8);
        recovery ^= 1;
      }
      return new Signature(r6, normS, recovery);
    }
    return { seed, k2sig };
  }
  const defaultSigOpts = { lowS: CURVE.lowS, prehash: false };
  const defaultVerOpts = { lowS: CURVE.lowS, prehash: false };
  function sign(msgHash, privKey, opts = defaultSigOpts) {
    const { seed, k2sig } = prepSig(msgHash, privKey, opts);
    const C6 = CURVE;
    const drbg = createHmacDrbg(C6.hash.outputLen, C6.nByteLength, C6.hmac);
    return drbg(seed, k2sig);
  }
  Point2.BASE._setWindowSize(8);
  function verify(signature, msgHash, publicKey, opts = defaultVerOpts) {
    const sg = signature;
    msgHash = ensureBytes("msgHash", msgHash);
    publicKey = ensureBytes("publicKey", publicKey);
    const { lowS, prehash, format } = opts;
    validateSigVerOpts(opts);
    if ("strict" in opts)
      throw new Error("options.strict was renamed to lowS");
    if (format !== void 0 && format !== "compact" && format !== "der")
      throw new Error("format must be compact or der");
    const isHex2 = typeof sg === "string" || isBytes2(sg);
    const isObj = !isHex2 && !format && typeof sg === "object" && sg !== null && typeof sg.r === "bigint" && typeof sg.s === "bigint";
    if (!isHex2 && !isObj)
      throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");
    let _sig = void 0;
    let P5;
    try {
      if (isObj)
        _sig = new Signature(sg.r, sg.s);
      if (isHex2) {
        try {
          if (format !== "compact")
            _sig = Signature.fromDER(sg);
        } catch (derError) {
          if (!(derError instanceof DER.Err))
            throw derError;
        }
        if (!_sig && format !== "der")
          _sig = Signature.fromCompact(sg);
      }
      P5 = Point2.fromHex(publicKey);
    } catch (error) {
      return false;
    }
    if (!_sig)
      return false;
    if (lowS && _sig.hasHighS())
      return false;
    if (prehash)
      msgHash = CURVE.hash(msgHash);
    const { r: r6, s: s8 } = _sig;
    const h8 = bits2int_modN(msgHash);
    const is2 = invN(s8);
    const u1 = modN2(h8 * is2);
    const u22 = modN2(r6 * is2);
    const R4 = Point2.BASE.multiplyAndAddUnsafe(P5, u1, u22)?.toAffine();
    if (!R4)
      return false;
    const v7 = modN2(R4.x);
    return v7 === r6;
  }
  return {
    CURVE,
    getPublicKey,
    getSharedSecret,
    sign,
    verify,
    ProjectivePoint: Point2,
    Signature,
    utils
  };
}
function SWUFpSqrtRatio(Fp, Z3) {
  const q2 = Fp.ORDER;
  let l12 = _0n5;
  for (let o10 = q2 - _1n5; o10 % _2n4 === _0n5; o10 /= _2n4)
    l12 += _1n5;
  const c1 = l12;
  const _2n_pow_c1_1 = _2n4 << c1 - _1n5 - _1n5;
  const _2n_pow_c1 = _2n_pow_c1_1 * _2n4;
  const c22 = (q2 - _1n5) / _2n_pow_c1;
  const c32 = (c22 - _1n5) / _2n4;
  const c42 = _2n_pow_c1 - _1n5;
  const c52 = _2n_pow_c1_1;
  const c62 = Fp.pow(Z3, c22);
  const c72 = Fp.pow(Z3, (c22 + _1n5) / _2n4);
  let sqrtRatio = (u4, v7) => {
    let tv1 = c62;
    let tv2 = Fp.pow(v7, c42);
    let tv3 = Fp.sqr(tv2);
    tv3 = Fp.mul(tv3, v7);
    let tv5 = Fp.mul(u4, tv3);
    tv5 = Fp.pow(tv5, c32);
    tv5 = Fp.mul(tv5, tv2);
    tv2 = Fp.mul(tv5, v7);
    tv3 = Fp.mul(tv5, u4);
    let tv4 = Fp.mul(tv3, tv2);
    tv5 = Fp.pow(tv4, c52);
    let isQR = Fp.eql(tv5, Fp.ONE);
    tv2 = Fp.mul(tv3, c72);
    tv5 = Fp.mul(tv4, tv1);
    tv3 = Fp.cmov(tv2, tv3, isQR);
    tv4 = Fp.cmov(tv5, tv4, isQR);
    for (let i8 = c1; i8 > _1n5; i8--) {
      let tv52 = i8 - _2n4;
      tv52 = _2n4 << tv52 - _1n5;
      let tvv5 = Fp.pow(tv4, tv52);
      const e1 = Fp.eql(tvv5, Fp.ONE);
      tv2 = Fp.mul(tv3, tv1);
      tv1 = Fp.mul(tv1, tv1);
      tvv5 = Fp.mul(tv4, tv1);
      tv3 = Fp.cmov(tv2, tv3, e1);
      tv4 = Fp.cmov(tvv5, tv4, e1);
    }
    return { isValid: isQR, value: tv3 };
  };
  if (Fp.ORDER % _4n2 === _3n2) {
    const c12 = (Fp.ORDER - _3n2) / _4n2;
    const c23 = Fp.sqrt(Fp.neg(Z3));
    sqrtRatio = (u4, v7) => {
      let tv1 = Fp.sqr(v7);
      const tv2 = Fp.mul(u4, v7);
      tv1 = Fp.mul(tv1, tv2);
      let y1 = Fp.pow(tv1, c12);
      y1 = Fp.mul(y1, tv2);
      const y22 = Fp.mul(y1, c23);
      const tv3 = Fp.mul(Fp.sqr(y1), v7);
      const isQR = Fp.eql(tv3, u4);
      let y7 = Fp.cmov(y22, y1, isQR);
      return { isValid: isQR, value: y7 };
    };
  }
  return sqrtRatio;
}
function mapToCurveSimpleSWU(Fp, opts) {
  validateField(Fp);
  if (!Fp.isValid(opts.A) || !Fp.isValid(opts.B) || !Fp.isValid(opts.Z))
    throw new Error("mapToCurveSimpleSWU: invalid opts");
  const sqrtRatio = SWUFpSqrtRatio(Fp, opts.Z);
  if (!Fp.isOdd)
    throw new Error("Fp.isOdd is not implemented!");
  return (u4) => {
    let tv1, tv2, tv3, tv4, tv5, tv6, x5, y7;
    tv1 = Fp.sqr(u4);
    tv1 = Fp.mul(tv1, opts.Z);
    tv2 = Fp.sqr(tv1);
    tv2 = Fp.add(tv2, tv1);
    tv3 = Fp.add(tv2, Fp.ONE);
    tv3 = Fp.mul(tv3, opts.B);
    tv4 = Fp.cmov(opts.Z, Fp.neg(tv2), !Fp.eql(tv2, Fp.ZERO));
    tv4 = Fp.mul(tv4, opts.A);
    tv2 = Fp.sqr(tv3);
    tv6 = Fp.sqr(tv4);
    tv5 = Fp.mul(tv6, opts.A);
    tv2 = Fp.add(tv2, tv5);
    tv2 = Fp.mul(tv2, tv3);
    tv6 = Fp.mul(tv6, tv4);
    tv5 = Fp.mul(tv6, opts.B);
    tv2 = Fp.add(tv2, tv5);
    x5 = Fp.mul(tv1, tv3);
    const { isValid, value } = sqrtRatio(tv2, tv6);
    y7 = Fp.mul(tv1, u4);
    y7 = Fp.mul(y7, value);
    x5 = Fp.cmov(x5, tv3, isValid);
    y7 = Fp.cmov(y7, value, isValid);
    const e1 = Fp.isOdd(u4) === Fp.isOdd(y7);
    y7 = Fp.cmov(Fp.neg(y7), y7, e1);
    x5 = Fp.div(x5, tv4);
    return { x: x5, y: y7 };
  };
}
var b2n, h2b, DERErr, DER, _0n5, _1n5, _2n4, _3n2, _4n2;
var init_weierstrass = __esm({
  "node_modules/viem/node_modules/@noble/curves/esm/abstract/weierstrass.js"() {
    init_curve();
    init_modular();
    init_utils2();
    init_utils2();
    ({ bytesToNumberBE: b2n, hexToBytes: h2b } = utils_exports);
    DERErr = class extends Error {
      constructor(m4 = "") {
        super(m4);
      }
    };
    DER = {
      // asn.1 DER encoding utils
      Err: DERErr,
      // Basic building block is TLV (Tag-Length-Value)
      _tlv: {
        encode: (tag, data2) => {
          const { Err: E6 } = DER;
          if (tag < 0 || tag > 256)
            throw new E6("tlv.encode: wrong tag");
          if (data2.length & 1)
            throw new E6("tlv.encode: unpadded data");
          const dataLen = data2.length / 2;
          const len = numberToHexUnpadded(dataLen);
          if (len.length / 2 & 128)
            throw new E6("tlv.encode: long form length too big");
          const lenLen = dataLen > 127 ? numberToHexUnpadded(len.length / 2 | 128) : "";
          const t6 = numberToHexUnpadded(tag);
          return t6 + lenLen + len + data2;
        },
        // v - value, l - left bytes (unparsed)
        decode(tag, data2) {
          const { Err: E6 } = DER;
          let pos = 0;
          if (tag < 0 || tag > 256)
            throw new E6("tlv.encode: wrong tag");
          if (data2.length < 2 || data2[pos++] !== tag)
            throw new E6("tlv.decode: wrong tlv");
          const first = data2[pos++];
          const isLong = !!(first & 128);
          let length2 = 0;
          if (!isLong)
            length2 = first;
          else {
            const lenLen = first & 127;
            if (!lenLen)
              throw new E6("tlv.decode(long): indefinite length not supported");
            if (lenLen > 4)
              throw new E6("tlv.decode(long): byte length is too big");
            const lengthBytes = data2.subarray(pos, pos + lenLen);
            if (lengthBytes.length !== lenLen)
              throw new E6("tlv.decode: length bytes not complete");
            if (lengthBytes[0] === 0)
              throw new E6("tlv.decode(long): zero leftmost byte");
            for (const b6 of lengthBytes)
              length2 = length2 << 8 | b6;
            pos += lenLen;
            if (length2 < 128)
              throw new E6("tlv.decode(long): not minimal encoding");
          }
          const v7 = data2.subarray(pos, pos + length2);
          if (v7.length !== length2)
            throw new E6("tlv.decode: wrong value length");
          return { v: v7, l: data2.subarray(pos + length2) };
        }
      },
      // https://crypto.stackexchange.com/a/57734 Leftmost bit of first byte is 'negative' flag,
      // since we always use positive integers here. It must always be empty:
      // - add zero byte if exists
      // - if next byte doesn't have a flag, leading zero is not allowed (minimal encoding)
      _int: {
        encode(num2) {
          const { Err: E6 } = DER;
          if (num2 < _0n5)
            throw new E6("integer: negative integers are not allowed");
          let hex = numberToHexUnpadded(num2);
          if (Number.parseInt(hex[0], 16) & 8)
            hex = "00" + hex;
          if (hex.length & 1)
            throw new E6("unexpected DER parsing assertion: unpadded hex");
          return hex;
        },
        decode(data2) {
          const { Err: E6 } = DER;
          if (data2[0] & 128)
            throw new E6("invalid signature integer: negative");
          if (data2[0] === 0 && !(data2[1] & 128))
            throw new E6("invalid signature integer: unnecessary leading zero");
          return b2n(data2);
        }
      },
      toSig(hex) {
        const { Err: E6, _int: int, _tlv: tlv } = DER;
        const data2 = typeof hex === "string" ? h2b(hex) : hex;
        abytes2(data2);
        const { v: seqBytes, l: seqLeftBytes } = tlv.decode(48, data2);
        if (seqLeftBytes.length)
          throw new E6("invalid signature: left bytes after parsing");
        const { v: rBytes, l: rLeftBytes } = tlv.decode(2, seqBytes);
        const { v: sBytes, l: sLeftBytes } = tlv.decode(2, rLeftBytes);
        if (sLeftBytes.length)
          throw new E6("invalid signature: left bytes after parsing");
        return { r: int.decode(rBytes), s: int.decode(sBytes) };
      },
      hexFromSig(sig) {
        const { _tlv: tlv, _int: int } = DER;
        const rs2 = tlv.encode(2, int.encode(sig.r));
        const ss = tlv.encode(2, int.encode(sig.s));
        const seq = rs2 + ss;
        return tlv.encode(48, seq);
      }
    };
    _0n5 = BigInt(0);
    _1n5 = BigInt(1);
    _2n4 = BigInt(2);
    _3n2 = BigInt(3);
    _4n2 = BigInt(4);
  }
});

// node_modules/viem/node_modules/@noble/curves/esm/_shortw_utils.js
function getHash(hash) {
  return {
    hash,
    hmac: (key, ...msgs) => hmac(hash, key, concatBytes(...msgs)),
    randomBytes
  };
}
function createCurve(curveDef, defHash) {
  const create2 = (hash) => weierstrass({ ...curveDef, ...getHash(hash) });
  return { ...create2(defHash), create: create2 };
}
var init_shortw_utils = __esm({
  "node_modules/viem/node_modules/@noble/curves/esm/_shortw_utils.js"() {
    init_hmac();
    init_utils();
    init_weierstrass();
  }
});

// node_modules/viem/node_modules/@noble/curves/esm/abstract/hash-to-curve.js
function i2osp(value, length2) {
  anum(value);
  anum(length2);
  if (value < 0 || value >= 1 << 8 * length2)
    throw new Error("invalid I2OSP input: " + value);
  const res = Array.from({ length: length2 }).fill(0);
  for (let i8 = length2 - 1; i8 >= 0; i8--) {
    res[i8] = value & 255;
    value >>>= 8;
  }
  return new Uint8Array(res);
}
function strxor(a5, b6) {
  const arr = new Uint8Array(a5.length);
  for (let i8 = 0; i8 < a5.length; i8++) {
    arr[i8] = a5[i8] ^ b6[i8];
  }
  return arr;
}
function anum(item) {
  if (!Number.isSafeInteger(item))
    throw new Error("number expected");
}
function expand_message_xmd(msg, DST, lenInBytes, H4) {
  abytes2(msg);
  abytes2(DST);
  anum(lenInBytes);
  if (DST.length > 255)
    DST = H4(concatBytes2(utf8ToBytes2("H2C-OVERSIZE-DST-"), DST));
  const { outputLen: b_in_bytes, blockLen: r_in_bytes } = H4;
  const ell = Math.ceil(lenInBytes / b_in_bytes);
  if (lenInBytes > 65535 || ell > 255)
    throw new Error("expand_message_xmd: invalid lenInBytes");
  const DST_prime = concatBytes2(DST, i2osp(DST.length, 1));
  const Z_pad = i2osp(0, r_in_bytes);
  const l_i_b_str = i2osp(lenInBytes, 2);
  const b6 = new Array(ell);
  const b_0 = H4(concatBytes2(Z_pad, msg, l_i_b_str, i2osp(0, 1), DST_prime));
  b6[0] = H4(concatBytes2(b_0, i2osp(1, 1), DST_prime));
  for (let i8 = 1; i8 <= ell; i8++) {
    const args = [strxor(b_0, b6[i8 - 1]), i2osp(i8 + 1, 1), DST_prime];
    b6[i8] = H4(concatBytes2(...args));
  }
  const pseudo_random_bytes = concatBytes2(...b6);
  return pseudo_random_bytes.slice(0, lenInBytes);
}
function expand_message_xof(msg, DST, lenInBytes, k7, H4) {
  abytes2(msg);
  abytes2(DST);
  anum(lenInBytes);
  if (DST.length > 255) {
    const dkLen = Math.ceil(2 * k7 / 8);
    DST = H4.create({ dkLen }).update(utf8ToBytes2("H2C-OVERSIZE-DST-")).update(DST).digest();
  }
  if (lenInBytes > 65535 || DST.length > 255)
    throw new Error("expand_message_xof: invalid lenInBytes");
  return H4.create({ dkLen: lenInBytes }).update(msg).update(i2osp(lenInBytes, 2)).update(DST).update(i2osp(DST.length, 1)).digest();
}
function hash_to_field(msg, count, options) {
  validateObject(options, {
    DST: "stringOrUint8Array",
    p: "bigint",
    m: "isSafeInteger",
    k: "isSafeInteger",
    hash: "hash"
  });
  const { p: p5, k: k7, m: m4, hash, expand, DST: _DST } = options;
  abytes2(msg);
  anum(count);
  const DST = typeof _DST === "string" ? utf8ToBytes2(_DST) : _DST;
  const log2p = p5.toString(2).length;
  const L4 = Math.ceil((log2p + k7) / 8);
  const len_in_bytes = count * m4 * L4;
  let prb;
  if (expand === "xmd") {
    prb = expand_message_xmd(msg, DST, len_in_bytes, hash);
  } else if (expand === "xof") {
    prb = expand_message_xof(msg, DST, len_in_bytes, k7, hash);
  } else if (expand === "_internal_pass") {
    prb = msg;
  } else {
    throw new Error('expand must be "xmd" or "xof"');
  }
  const u4 = new Array(count);
  for (let i8 = 0; i8 < count; i8++) {
    const e10 = new Array(m4);
    for (let j3 = 0; j3 < m4; j3++) {
      const elm_offset = L4 * (j3 + i8 * m4);
      const tv = prb.subarray(elm_offset, elm_offset + L4);
      e10[j3] = mod(os2ip(tv), p5);
    }
    u4[i8] = e10;
  }
  return u4;
}
function isogenyMap(field, map) {
  const COEFF = map.map((i8) => Array.from(i8).reverse());
  return (x5, y7) => {
    const [xNum, xDen, yNum, yDen] = COEFF.map((val) => val.reduce((acc, i8) => field.add(field.mul(acc, x5), i8)));
    x5 = field.div(xNum, xDen);
    y7 = field.mul(y7, field.div(yNum, yDen));
    return { x: x5, y: y7 };
  };
}
function createHasher(Point2, mapToCurve, def) {
  if (typeof mapToCurve !== "function")
    throw new Error("mapToCurve() must be defined");
  return {
    // Encodes byte string to elliptic curve.
    // hash_to_curve from https://www.rfc-editor.org/rfc/rfc9380#section-3
    hashToCurve(msg, options) {
      const u4 = hash_to_field(msg, 2, { ...def, DST: def.DST, ...options });
      const u0 = Point2.fromAffine(mapToCurve(u4[0]));
      const u1 = Point2.fromAffine(mapToCurve(u4[1]));
      const P5 = u0.add(u1).clearCofactor();
      P5.assertValidity();
      return P5;
    },
    // Encodes byte string to elliptic curve.
    // encode_to_curve from https://www.rfc-editor.org/rfc/rfc9380#section-3
    encodeToCurve(msg, options) {
      const u4 = hash_to_field(msg, 1, { ...def, DST: def.encodeDST, ...options });
      const P5 = Point2.fromAffine(mapToCurve(u4[0])).clearCofactor();
      P5.assertValidity();
      return P5;
    },
    // Same as encodeToCurve, but without hash
    mapToCurve(scalars) {
      if (!Array.isArray(scalars))
        throw new Error("mapToCurve: expected array of bigints");
      for (const i8 of scalars)
        if (typeof i8 !== "bigint")
          throw new Error("mapToCurve: expected array of bigints");
      const P5 = Point2.fromAffine(mapToCurve(scalars)).clearCofactor();
      P5.assertValidity();
      return P5;
    }
  };
}
var os2ip;
var init_hash_to_curve = __esm({
  "node_modules/viem/node_modules/@noble/curves/esm/abstract/hash-to-curve.js"() {
    init_modular();
    init_utils2();
    os2ip = bytesToNumberBE;
  }
});

// node_modules/viem/node_modules/@noble/curves/esm/secp256k1.js
var secp256k1_exports = {};
__export(secp256k1_exports, {
  encodeToCurve: () => encodeToCurve,
  hashToCurve: () => hashToCurve,
  schnorr: () => schnorr,
  secp256k1: () => secp256k1
});
function sqrtMod(y7) {
  const P5 = secp256k1P;
  const _3n3 = BigInt(3), _6n = BigInt(6), _11n = BigInt(11), _22n = BigInt(22);
  const _23n = BigInt(23), _44n = BigInt(44), _88n = BigInt(88);
  const b22 = y7 * y7 * y7 % P5;
  const b32 = b22 * b22 * y7 % P5;
  const b6 = pow2(b32, _3n3, P5) * b32 % P5;
  const b9 = pow2(b6, _3n3, P5) * b32 % P5;
  const b11 = pow2(b9, _2n5, P5) * b22 % P5;
  const b222 = pow2(b11, _11n, P5) * b11 % P5;
  const b44 = pow2(b222, _22n, P5) * b222 % P5;
  const b88 = pow2(b44, _44n, P5) * b44 % P5;
  const b176 = pow2(b88, _88n, P5) * b88 % P5;
  const b220 = pow2(b176, _44n, P5) * b44 % P5;
  const b223 = pow2(b220, _3n3, P5) * b32 % P5;
  const t1 = pow2(b223, _23n, P5) * b222 % P5;
  const t22 = pow2(t1, _6n, P5) * b22 % P5;
  const root = pow2(t22, _2n5, P5);
  if (!Fpk1.eql(Fpk1.sqr(root), y7))
    throw new Error("Cannot find square root");
  return root;
}
function taggedHash(tag, ...messages) {
  let tagP = TAGGED_HASH_PREFIXES[tag];
  if (tagP === void 0) {
    const tagH = sha256(Uint8Array.from(tag, (c9) => c9.charCodeAt(0)));
    tagP = concatBytes2(tagH, tagH);
    TAGGED_HASH_PREFIXES[tag] = tagP;
  }
  return sha256(concatBytes2(tagP, ...messages));
}
function schnorrGetExtPubKey(priv) {
  let d_ = secp256k1.utils.normPrivateKeyToScalar(priv);
  let p5 = Point.fromPrivateKey(d_);
  const scalar = p5.hasEvenY() ? d_ : modN(-d_);
  return { scalar, bytes: pointToBytes(p5) };
}
function lift_x(x5) {
  aInRange("x", x5, _1n6, secp256k1P);
  const xx = modP(x5 * x5);
  const c9 = modP(xx * x5 + BigInt(7));
  let y7 = sqrtMod(c9);
  if (y7 % _2n5 !== _0n6)
    y7 = modP(-y7);
  const p5 = new Point(x5, y7, _1n6);
  p5.assertValidity();
  return p5;
}
function challenge(...args) {
  return modN(num(taggedHash("BIP0340/challenge", ...args)));
}
function schnorrGetPublicKey(privateKey) {
  return schnorrGetExtPubKey(privateKey).bytes;
}
function schnorrSign(message, privateKey, auxRand = randomBytes(32)) {
  const m4 = ensureBytes("message", message);
  const { bytes: px, scalar: d6 } = schnorrGetExtPubKey(privateKey);
  const a5 = ensureBytes("auxRand", auxRand, 32);
  const t6 = numTo32b(d6 ^ num(taggedHash("BIP0340/aux", a5)));
  const rand = taggedHash("BIP0340/nonce", t6, px, m4);
  const k_ = modN(num(rand));
  if (k_ === _0n6)
    throw new Error("sign failed: k is zero");
  const { bytes: rx, scalar: k7 } = schnorrGetExtPubKey(k_);
  const e10 = challenge(rx, px, m4);
  const sig = new Uint8Array(64);
  sig.set(rx, 0);
  sig.set(numTo32b(modN(k7 + e10 * d6)), 32);
  if (!schnorrVerify(sig, m4, px))
    throw new Error("sign: Invalid signature produced");
  return sig;
}
function schnorrVerify(signature, message, publicKey) {
  const sig = ensureBytes("signature", signature, 64);
  const m4 = ensureBytes("message", message);
  const pub = ensureBytes("publicKey", publicKey, 32);
  try {
    const P5 = lift_x(num(pub));
    const r6 = num(sig.subarray(0, 32));
    if (!inRange(r6, _1n6, secp256k1P))
      return false;
    const s8 = num(sig.subarray(32, 64));
    if (!inRange(s8, _1n6, secp256k1N))
      return false;
    const e10 = challenge(numTo32b(r6), pointToBytes(P5), m4);
    const R4 = GmulAdd(P5, s8, modN(-e10));
    if (!R4 || !R4.hasEvenY() || R4.toAffine().x !== r6)
      return false;
    return true;
  } catch (error) {
    return false;
  }
}
var secp256k1P, secp256k1N, _1n6, _2n5, divNearest, Fpk1, secp256k1, _0n6, TAGGED_HASH_PREFIXES, pointToBytes, numTo32b, modP, modN, Point, GmulAdd, num, schnorr, isoMap, mapSWU, htf, hashToCurve, encodeToCurve;
var init_secp256k1 = __esm({
  "node_modules/viem/node_modules/@noble/curves/esm/secp256k1.js"() {
    init_sha256();
    init_utils();
    init_shortw_utils();
    init_hash_to_curve();
    init_modular();
    init_utils2();
    init_weierstrass();
    secp256k1P = BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f");
    secp256k1N = BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141");
    _1n6 = BigInt(1);
    _2n5 = BigInt(2);
    divNearest = (a5, b6) => (a5 + b6 / _2n5) / b6;
    Fpk1 = Field(secp256k1P, void 0, void 0, { sqrt: sqrtMod });
    secp256k1 = createCurve({
      a: BigInt(0),
      // equation params: a, b
      b: BigInt(7),
      Fp: Fpk1,
      // Field's prime: 2n**256n - 2n**32n - 2n**9n - 2n**8n - 2n**7n - 2n**6n - 2n**4n - 1n
      n: secp256k1N,
      // Curve order, total count of valid points in the field
      // Base point (x, y) aka generator point
      Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
      Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
      h: BigInt(1),
      // Cofactor
      lowS: true,
      // Allow only low-S signatures by default in sign() and verify()
      endo: {
        // Endomorphism, see above
        beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
        splitScalar: (k7) => {
          const n11 = secp256k1N;
          const a1 = BigInt("0x3086d221a7d46bcde86c90e49284eb15");
          const b1 = -_1n6 * BigInt("0xe4437ed6010e88286f547fa90abfe4c3");
          const a22 = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8");
          const b22 = a1;
          const POW_2_128 = BigInt("0x100000000000000000000000000000000");
          const c1 = divNearest(b22 * k7, n11);
          const c22 = divNearest(-b1 * k7, n11);
          let k1 = mod(k7 - c1 * a1 - c22 * a22, n11);
          let k22 = mod(-c1 * b1 - c22 * b22, n11);
          const k1neg = k1 > POW_2_128;
          const k2neg = k22 > POW_2_128;
          if (k1neg)
            k1 = n11 - k1;
          if (k2neg)
            k22 = n11 - k22;
          if (k1 > POW_2_128 || k22 > POW_2_128) {
            throw new Error("splitScalar: Endomorphism failed, k=" + k7);
          }
          return { k1neg, k1, k2neg, k2: k22 };
        }
      }
    }, sha256);
    _0n6 = BigInt(0);
    TAGGED_HASH_PREFIXES = {};
    pointToBytes = (point) => point.toRawBytes(true).slice(1);
    numTo32b = (n11) => numberToBytesBE(n11, 32);
    modP = (x5) => mod(x5, secp256k1P);
    modN = (x5) => mod(x5, secp256k1N);
    Point = secp256k1.ProjectivePoint;
    GmulAdd = (Q3, a5, b6) => Point.BASE.multiplyAndAddUnsafe(Q3, a5, b6);
    num = bytesToNumberBE;
    schnorr = /* @__PURE__ */ (() => ({
      getPublicKey: schnorrGetPublicKey,
      sign: schnorrSign,
      verify: schnorrVerify,
      utils: {
        randomPrivateKey: secp256k1.utils.randomPrivateKey,
        lift_x,
        pointToBytes,
        numberToBytesBE,
        bytesToNumberBE,
        taggedHash,
        mod
      }
    }))();
    isoMap = /* @__PURE__ */ (() => isogenyMap(Fpk1, [
      // xNum
      [
        "0x8e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38daaaaa8c7",
        "0x7d3d4c80bc321d5b9f315cea7fd44c5d595d2fc0bf63b92dfff1044f17c6581",
        "0x534c328d23f234e6e2a413deca25caece4506144037c40314ecbd0b53d9dd262",
        "0x8e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38e38daaaaa88c"
      ],
      // xDen
      [
        "0xd35771193d94918a9ca34ccbb7b640dd86cd409542f8487d9fe6b745781eb49b",
        "0xedadc6f64383dc1df7c4b2d51b54225406d36b641f5e41bbc52a56612a8c6d14",
        "0x0000000000000000000000000000000000000000000000000000000000000001"
        // LAST 1
      ],
      // yNum
      [
        "0x4bda12f684bda12f684bda12f684bda12f684bda12f684bda12f684b8e38e23c",
        "0xc75e0c32d5cb7c0fa9d0a54b12a0a6d5647ab046d686da6fdffc90fc201d71a3",
        "0x29a6194691f91a73715209ef6512e576722830a201be2018a765e85a9ecee931",
        "0x2f684bda12f684bda12f684bda12f684bda12f684bda12f684bda12f38e38d84"
      ],
      // yDen
      [
        "0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffff93b",
        "0x7a06534bb8bdb49fd5e9e6632722c2989467c1bfc8e8d978dfb425d2685c2573",
        "0x6484aa716545ca2cf3a70c3fa8fe337e0a3d21162f0d6299a7bf8192bfd2a76f",
        "0x0000000000000000000000000000000000000000000000000000000000000001"
        // LAST 1
      ]
    ].map((i8) => i8.map((j3) => BigInt(j3)))))();
    mapSWU = /* @__PURE__ */ (() => mapToCurveSimpleSWU(Fpk1, {
      A: BigInt("0x3f8731abdd661adca08a5558f0f5d272e953d363cb6f0e5d405447c01a444533"),
      B: BigInt("1771"),
      Z: Fpk1.create(BigInt("-11"))
    }))();
    htf = /* @__PURE__ */ (() => createHasher(secp256k1.ProjectivePoint, (scalars) => {
      const { x: x5, y: y7 } = mapSWU(Fpk1.create(scalars[0]));
      return isoMap(x5, y7);
    }, {
      DST: "secp256k1_XMD:SHA-256_SSWU_RO_",
      encodeDST: "secp256k1_XMD:SHA-256_SSWU_NU_",
      p: Fpk1.ORDER,
      m: 1,
      k: 128,
      expand: "xmd",
      hash: sha256
    }))();
    hashToCurve = /* @__PURE__ */ (() => htf.hashToCurve)();
    encodeToCurve = /* @__PURE__ */ (() => htf.encodeToCurve)();
  }
});

// node_modules/@walletconnect/environment/dist/cjs/crypto.js
var require_crypto = __commonJS({
  "node_modules/@walletconnect/environment/dist/cjs/crypto.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isBrowserCryptoAvailable = exports.getSubtleCrypto = exports.getBrowerCrypto = void 0;
    function getBrowerCrypto() {
      return (global === null || global === void 0 ? void 0 : global.crypto) || (global === null || global === void 0 ? void 0 : global.msCrypto) || {};
    }
    exports.getBrowerCrypto = getBrowerCrypto;
    function getSubtleCrypto() {
      const browserCrypto = getBrowerCrypto();
      return browserCrypto.subtle || browserCrypto.webkitSubtle;
    }
    exports.getSubtleCrypto = getSubtleCrypto;
    function isBrowserCryptoAvailable() {
      return !!getBrowerCrypto() && !!getSubtleCrypto();
    }
    exports.isBrowserCryptoAvailable = isBrowserCryptoAvailable;
  }
});

// node_modules/@walletconnect/environment/dist/cjs/env.js
var require_env = __commonJS({
  "node_modules/@walletconnect/environment/dist/cjs/env.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isBrowser = exports.isNode = exports.isReactNative = void 0;
    function isReactNative() {
      return typeof document === "undefined" && typeof navigator !== "undefined" && navigator.product === "ReactNative";
    }
    exports.isReactNative = isReactNative;
    function isNode2() {
      return typeof process !== "undefined" && typeof process.versions !== "undefined" && typeof process.versions.node !== "undefined";
    }
    exports.isNode = isNode2;
    function isBrowser() {
      return !isReactNative() && !isNode2();
    }
    exports.isBrowser = isBrowser;
  }
});

// node_modules/@walletconnect/environment/dist/cjs/index.js
var require_cjs4 = __commonJS({
  "node_modules/@walletconnect/environment/dist/cjs/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    tslib_1.__exportStar(require_crypto(), exports);
    tslib_1.__exportStar(require_env(), exports);
  }
});

// node_modules/ws/browser.js
var require_browser2 = __commonJS({
  "node_modules/ws/browser.js"(exports, module) {
    "use strict";
    module.exports = function() {
      throw new Error(
        "ws does not work in the browser. Browser clients must use the native WebSocket object"
      );
    };
  }
});

// node_modules/proxy-compare/dist/index.modern.js
var e2, t, s3, c6, l6, y5, h5;
var init_index_modern = __esm({
  "node_modules/proxy-compare/dist/index.modern.js"() {
    e2 = Symbol();
    t = Symbol();
    s3 = Object.getPrototypeOf;
    c6 = /* @__PURE__ */ new WeakMap();
    l6 = (e10) => e10 && (c6.has(e10) ? c6.get(e10) : s3(e10) === Object.prototype || s3(e10) === Array.prototype);
    y5 = (e10) => l6(e10) && e10[t] || null;
    h5 = (e10, t6 = true) => {
      c6.set(e10, t6);
    };
  }
});

// node_modules/valtio/esm/vanilla.mjs
function proxy(initialObject = {}) {
  return defaultProxyFunction(initialObject);
}
function subscribe(proxyObject, callback, notifyInSync) {
  const proxyState = proxyStateMap.get(proxyObject);
  if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && !proxyState) {
    console.warn("Please use proxy object");
  }
  let promise;
  const ops = [];
  const addListener = proxyState[3];
  let isListenerActive = false;
  const listener = (op) => {
    ops.push(op);
    if (notifyInSync) {
      callback(ops.splice(0));
      return;
    }
    if (!promise) {
      promise = Promise.resolve().then(() => {
        promise = void 0;
        if (isListenerActive) {
          callback(ops.splice(0));
        }
      });
    }
  };
  const removeListener = addListener(listener);
  isListenerActive = true;
  return () => {
    isListenerActive = false;
    removeListener();
  };
}
function snapshot(proxyObject, handlePromise) {
  const proxyState = proxyStateMap.get(proxyObject);
  if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && !proxyState) {
    console.warn("Please use proxy object");
  }
  const [target, ensureVersion, createSnapshot] = proxyState;
  return createSnapshot(target, ensureVersion(), handlePromise);
}
var isObject, proxyStateMap, refSet, buildProxyFunction, defaultProxyFunction;
var init_vanilla = __esm({
  "node_modules/valtio/esm/vanilla.mjs"() {
    init_index_modern();
    isObject = (x5) => typeof x5 === "object" && x5 !== null;
    proxyStateMap = /* @__PURE__ */ new WeakMap();
    refSet = /* @__PURE__ */ new WeakSet();
    buildProxyFunction = (objectIs = Object.is, newProxy = (target, handler) => new Proxy(target, handler), canProxy = (x5) => isObject(x5) && !refSet.has(x5) && (Array.isArray(x5) || !(Symbol.iterator in x5)) && !(x5 instanceof WeakMap) && !(x5 instanceof WeakSet) && !(x5 instanceof Error) && !(x5 instanceof Number) && !(x5 instanceof Date) && !(x5 instanceof String) && !(x5 instanceof RegExp) && !(x5 instanceof ArrayBuffer), defaultHandlePromise = (promise) => {
      switch (promise.status) {
        case "fulfilled":
          return promise.value;
        case "rejected":
          throw promise.reason;
        default:
          throw promise;
      }
    }, snapCache = /* @__PURE__ */ new WeakMap(), createSnapshot = (target, version3, handlePromise = defaultHandlePromise) => {
      const cache = snapCache.get(target);
      if ((cache == null ? void 0 : cache[0]) === version3) {
        return cache[1];
      }
      const snap = Array.isArray(target) ? [] : Object.create(Object.getPrototypeOf(target));
      h5(snap, true);
      snapCache.set(target, [version3, snap]);
      Reflect.ownKeys(target).forEach((key) => {
        if (Object.getOwnPropertyDescriptor(snap, key)) {
          return;
        }
        const value = Reflect.get(target, key);
        const desc = {
          value,
          enumerable: true,
          // This is intentional to avoid copying with proxy-compare.
          // It's still non-writable, so it avoids assigning a value.
          configurable: true
        };
        if (refSet.has(value)) {
          h5(value, false);
        } else if (value instanceof Promise) {
          delete desc.value;
          desc.get = () => handlePromise(value);
        } else if (proxyStateMap.has(value)) {
          const [target2, ensureVersion] = proxyStateMap.get(
            value
          );
          desc.value = createSnapshot(
            target2,
            ensureVersion(),
            handlePromise
          );
        }
        Object.defineProperty(snap, key, desc);
      });
      return Object.preventExtensions(snap);
    }, proxyCache = /* @__PURE__ */ new WeakMap(), versionHolder = [1, 1], proxyFunction = (initialObject) => {
      if (!isObject(initialObject)) {
        throw new Error("object required");
      }
      const found = proxyCache.get(initialObject);
      if (found) {
        return found;
      }
      let version3 = versionHolder[0];
      const listeners = /* @__PURE__ */ new Set();
      const notifyUpdate = (op, nextVersion = ++versionHolder[0]) => {
        if (version3 !== nextVersion) {
          version3 = nextVersion;
          listeners.forEach((listener) => listener(op, nextVersion));
        }
      };
      let checkVersion = versionHolder[1];
      const ensureVersion = (nextCheckVersion = ++versionHolder[1]) => {
        if (checkVersion !== nextCheckVersion && !listeners.size) {
          checkVersion = nextCheckVersion;
          propProxyStates.forEach(([propProxyState]) => {
            const propVersion = propProxyState[1](nextCheckVersion);
            if (propVersion > version3) {
              version3 = propVersion;
            }
          });
        }
        return version3;
      };
      const createPropListener = (prop) => (op, nextVersion) => {
        const newOp = [...op];
        newOp[1] = [prop, ...newOp[1]];
        notifyUpdate(newOp, nextVersion);
      };
      const propProxyStates = /* @__PURE__ */ new Map();
      const addPropListener = (prop, propProxyState) => {
        if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && propProxyStates.has(prop)) {
          throw new Error("prop listener already exists");
        }
        if (listeners.size) {
          const remove = propProxyState[3](createPropListener(prop));
          propProxyStates.set(prop, [propProxyState, remove]);
        } else {
          propProxyStates.set(prop, [propProxyState]);
        }
      };
      const removePropListener = (prop) => {
        var _a;
        const entry = propProxyStates.get(prop);
        if (entry) {
          propProxyStates.delete(prop);
          (_a = entry[1]) == null ? void 0 : _a.call(entry);
        }
      };
      const addListener = (listener) => {
        listeners.add(listener);
        if (listeners.size === 1) {
          propProxyStates.forEach(([propProxyState, prevRemove], prop) => {
            if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production" && prevRemove) {
              throw new Error("remove already exists");
            }
            const remove = propProxyState[3](createPropListener(prop));
            propProxyStates.set(prop, [propProxyState, remove]);
          });
        }
        const removeListener = () => {
          listeners.delete(listener);
          if (listeners.size === 0) {
            propProxyStates.forEach(([propProxyState, remove], prop) => {
              if (remove) {
                remove();
                propProxyStates.set(prop, [propProxyState]);
              }
            });
          }
        };
        return removeListener;
      };
      const baseObject = Array.isArray(initialObject) ? [] : Object.create(Object.getPrototypeOf(initialObject));
      const handler = {
        deleteProperty(target, prop) {
          const prevValue = Reflect.get(target, prop);
          removePropListener(prop);
          const deleted = Reflect.deleteProperty(target, prop);
          if (deleted) {
            notifyUpdate(["delete", [prop], prevValue]);
          }
          return deleted;
        },
        set(target, prop, value, receiver) {
          const hasPrevValue = Reflect.has(target, prop);
          const prevValue = Reflect.get(target, prop, receiver);
          if (hasPrevValue && (objectIs(prevValue, value) || proxyCache.has(value) && objectIs(prevValue, proxyCache.get(value)))) {
            return true;
          }
          removePropListener(prop);
          if (isObject(value)) {
            value = y5(value) || value;
          }
          let nextValue = value;
          if (value instanceof Promise) {
            value.then((v7) => {
              value.status = "fulfilled";
              value.value = v7;
              notifyUpdate(["resolve", [prop], v7]);
            }).catch((e10) => {
              value.status = "rejected";
              value.reason = e10;
              notifyUpdate(["reject", [prop], e10]);
            });
          } else {
            if (!proxyStateMap.has(value) && canProxy(value)) {
              nextValue = proxyFunction(value);
            }
            const childProxyState = !refSet.has(nextValue) && proxyStateMap.get(nextValue);
            if (childProxyState) {
              addPropListener(prop, childProxyState);
            }
          }
          Reflect.set(target, prop, nextValue, receiver);
          notifyUpdate(["set", [prop], value, prevValue]);
          return true;
        }
      };
      const proxyObject = newProxy(baseObject, handler);
      proxyCache.set(initialObject, proxyObject);
      const proxyState = [
        baseObject,
        ensureVersion,
        createSnapshot,
        addListener
      ];
      proxyStateMap.set(proxyObject, proxyState);
      Reflect.ownKeys(initialObject).forEach((key) => {
        const desc = Object.getOwnPropertyDescriptor(
          initialObject,
          key
        );
        if ("value" in desc) {
          proxyObject[key] = initialObject[key];
          delete desc.value;
          delete desc.writable;
        }
        Object.defineProperty(baseObject, key, desc);
      });
      return proxyObject;
    }) => [
      // public functions
      proxyFunction,
      // shared state
      proxyStateMap,
      refSet,
      // internal things
      objectIs,
      newProxy,
      canProxy,
      defaultHandlePromise,
      snapCache,
      createSnapshot,
      proxyCache,
      versionHolder
    ];
    [defaultProxyFunction] = buildProxyFunction();
  }
});

// node_modules/@walletconnect/modal-core/dist/index.js
async function fetchListings(endpoint, params) {
  const allParams = __spreadValues$2({ sdkType: SDK_TYPE, sdkVersion: SDK_VERSION }, params);
  const url = new URL(endpoint, W3M_API);
  url.searchParams.append("projectId", ConfigCtrl.state.projectId);
  Object.entries(allParams).forEach(([key, value]) => {
    if (value) {
      url.searchParams.append(key, String(value));
    }
  });
  const request = await fetch(url);
  return request.json();
}
function isDarkMode() {
  return typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches;
}
var state$7, RouterCtrl, CoreUtil, isEnabled, state$6, EventsCtrl, state$5, OptionsCtrl, state$4, ConfigCtrl, __defProp$2, __getOwnPropSymbols$2, __hasOwnProp$2, __propIsEnum$2, __defNormalProp$2, __spreadValues$2, W3M_API, SDK_TYPE, SDK_VERSION, ExplorerUtil, __defProp$1, __getOwnPropSymbols$1, __hasOwnProp$1, __propIsEnum$1, __defNormalProp$1, __spreadValues$1, isMobile, state$3, ExplorerCtrl, state$2, ModalCtrl, __defProp2, __getOwnPropSymbols, __hasOwnProp2, __propIsEnum, __defNormalProp, __spreadValues, state$1, ThemeCtrl, state, ToastCtrl;
var init_dist = __esm({
  "node_modules/@walletconnect/modal-core/dist/index.js"() {
    init_vanilla();
    state$7 = proxy({
      history: ["ConnectWallet"],
      view: "ConnectWallet",
      data: void 0
    });
    RouterCtrl = {
      state: state$7,
      subscribe(callback) {
        return subscribe(state$7, () => callback(state$7));
      },
      push(view, data2) {
        if (view !== state$7.view) {
          state$7.view = view;
          if (data2) {
            state$7.data = data2;
          }
          state$7.history.push(view);
        }
      },
      reset(view) {
        state$7.view = view;
        state$7.history = [view];
      },
      replace(view) {
        if (state$7.history.length > 1) {
          state$7.history[state$7.history.length - 1] = view;
          state$7.view = view;
        }
      },
      goBack() {
        if (state$7.history.length > 1) {
          state$7.history.pop();
          const [last] = state$7.history.slice(-1);
          state$7.view = last;
        }
      },
      setData(data2) {
        state$7.data = data2;
      }
    };
    CoreUtil = {
      WALLETCONNECT_DEEPLINK_CHOICE: "WALLETCONNECT_DEEPLINK_CHOICE",
      WCM_VERSION: "WCM_VERSION",
      RECOMMENDED_WALLET_AMOUNT: 9,
      isMobile() {
        if (typeof window !== "undefined") {
          return Boolean(
            window.matchMedia("(pointer:coarse)").matches || /Android|webOS|iPhone|iPad|iPod|BlackBerry|Opera Mini/u.test(navigator.userAgent)
          );
        }
        return false;
      },
      isAndroid() {
        return CoreUtil.isMobile() && navigator.userAgent.toLowerCase().includes("android");
      },
      isIos() {
        const ua2 = navigator.userAgent.toLowerCase();
        return CoreUtil.isMobile() && (ua2.includes("iphone") || ua2.includes("ipad"));
      },
      isHttpUrl(url) {
        return url.startsWith("http://") || url.startsWith("https://");
      },
      isArray(data2) {
        return Array.isArray(data2) && data2.length > 0;
      },
      isTelegram() {
        return typeof window !== "undefined" && // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (Boolean(window.TelegramWebviewProxy) || // eslint-disable-next-line @typescript-eslint/no-explicit-any
        Boolean(window.Telegram) || // eslint-disable-next-line @typescript-eslint/no-explicit-any
        Boolean(window.TelegramWebviewProxyProto));
      },
      formatNativeUrl(appUrl, wcUri, name2) {
        if (CoreUtil.isHttpUrl(appUrl)) {
          return this.formatUniversalUrl(appUrl, wcUri, name2);
        }
        if (/^ok(?:ex|x|xwallet):/i.test(String(appUrl || "")) || /okx/i.test(String(name2 || ""))) {
          const href = `okx://web3/wallet/walletConnect?uri=${encodeURIComponent(wcUri)}`;
          this.setWalletConnectDeepLink(href, name2);
          return href;
        }
        let safeAppUrl = appUrl;
        if (!safeAppUrl.includes("://")) {
          safeAppUrl = appUrl.replaceAll("/", "").replaceAll(":", "");
          safeAppUrl = `${safeAppUrl}://`;
        }
        if (!safeAppUrl.endsWith("/")) {
          safeAppUrl = `${safeAppUrl}/`;
        }
        this.setWalletConnectDeepLink(safeAppUrl, name2);
        const encodedWcUrl = encodeURIComponent(wcUri);
        return `${safeAppUrl}wc?uri=${encodedWcUrl}`;
      },
      formatUniversalUrl(appUrl, wcUri, name2) {
        if (!CoreUtil.isHttpUrl(appUrl)) {
          return this.formatNativeUrl(appUrl, wcUri, name2);
        }
        let safeAppUrl = appUrl;
        if (safeAppUrl.startsWith("https://t.me")) {
          const formattedUri = Buffer.from(wcUri).toString("base64").replace(/[=]/g, "");
          if (safeAppUrl.endsWith("/")) {
            safeAppUrl = safeAppUrl.slice(0, -1);
          }
          this.setWalletConnectDeepLink(safeAppUrl, name2);
          const url = new URL(safeAppUrl);
          url.searchParams.set("startapp", formattedUri);
          const link = url.toString();
          return link;
        }
        const url = new URL(safeAppUrl);
        if (url.searchParams.get("appendQuery") === "true" && url.searchParams.get("deeplink")) {
          url.searchParams.set("uri", wcUri);
          const link = url.toString();
          this.setWalletConnectDeepLink(link, name2);
          return link;
        }
        if (/okx\.com$/i.test(url.hostname) || /(?:^|\.)okx\.com$/i.test(url.hostname) || /okx/i.test(String(name2 || ""))) {
          const out = new URL("https://www.okx.com/download");
          out.searchParams.set("appendQuery", "true");
          out.searchParams.set("deeplink", "okx://web3/wallet/walletConnect");
          out.searchParams.set("uri", wcUri);
          const link = out.toString();
          this.setWalletConnectDeepLink(link, name2);
          return link;
        }
        const path = url.pathname.replace(/\/+$/, "");
        url.pathname = /\/wc$/i.test(path) ? path : `${path}/wc`;
        url.searchParams.set("uri", wcUri);
        const link = url.toString();
        this.setWalletConnectDeepLink(link, name2);
        return link;
      },
      async wait(miliseconds) {
        return new Promise((resolve) => {
          setTimeout(resolve, miliseconds);
        });
      },
      openHref(href, target) {
        const adjustedTarget = this.isTelegram() ? "_blank" : target;
        window.open(href, adjustedTarget, "noreferrer noopener");
      },
      setWalletConnectDeepLink(href, name2) {
        try {
          localStorage.setItem(CoreUtil.WALLETCONNECT_DEEPLINK_CHOICE, JSON.stringify({ href, name: name2 }));
        } catch (e10) {
          console.info("Unable to set WalletConnect deep link");
        }
      },
      setWalletConnectAndroidDeepLink(wcUri) {
        try {
          const [href] = wcUri.split("?");
          localStorage.setItem(
            CoreUtil.WALLETCONNECT_DEEPLINK_CHOICE,
            JSON.stringify({ href, name: "Android" })
          );
        } catch (e10) {
          console.info("Unable to set WalletConnect android deep link");
        }
      },
      removeWalletConnectDeepLink() {
        try {
          localStorage.removeItem(CoreUtil.WALLETCONNECT_DEEPLINK_CHOICE);
        } catch (e10) {
          console.info("Unable to remove WalletConnect deep link");
        }
      },
      setModalVersionInStorage() {
        try {
          if (typeof localStorage !== "undefined") {
            localStorage.setItem(CoreUtil.WCM_VERSION, "2.7.0");
          }
        } catch (e10) {
          console.info("Unable to set Web3Modal version in storage");
        }
      },
      getWalletRouterData() {
        var _a;
        const routerData = (_a = RouterCtrl.state.data) == null ? void 0 : _a.Wallet;
        if (!routerData) {
          throw new Error('Missing "Wallet" view data');
        }
        return routerData;
      }
    };
    isEnabled = typeof location !== "undefined" && (location.hostname.includes("localhost") || location.protocol.includes("https"));
    state$6 = proxy({
      enabled: isEnabled,
      userSessionId: "",
      events: [],
      connectedWalletId: void 0
    });
    EventsCtrl = {
      state: state$6,
      subscribe(callback) {
        return subscribe(state$6.events, () => callback(snapshot(state$6.events[state$6.events.length - 1])));
      },
      initialize() {
        if (state$6.enabled && typeof (crypto == null ? void 0 : crypto.randomUUID) !== "undefined") {
          state$6.userSessionId = crypto.randomUUID();
        }
      },
      setConnectedWalletId(connectedWalletId) {
        state$6.connectedWalletId = connectedWalletId;
      },
      click(data2) {
        if (state$6.enabled) {
          const event = {
            type: "CLICK",
            name: data2.name,
            userSessionId: state$6.userSessionId,
            timestamp: Date.now(),
            data: data2
          };
          state$6.events.push(event);
        }
      },
      track(data2) {
        if (state$6.enabled) {
          const event = {
            type: "TRACK",
            name: data2.name,
            userSessionId: state$6.userSessionId,
            timestamp: Date.now(),
            data: data2
          };
          state$6.events.push(event);
        }
      },
      view(data2) {
        if (state$6.enabled) {
          const event = {
            type: "VIEW",
            name: data2.name,
            userSessionId: state$6.userSessionId,
            timestamp: Date.now(),
            data: data2
          };
          state$6.events.push(event);
        }
      }
    };
    state$5 = proxy({
      chains: void 0,
      walletConnectUri: void 0,
      isAuth: false,
      isCustomDesktop: false,
      isCustomMobile: false,
      isDataLoaded: false,
      isUiLoaded: false
    });
    OptionsCtrl = {
      state: state$5,
      subscribe(callback) {
        return subscribe(state$5, () => callback(state$5));
      },
      setChains(chains) {
        state$5.chains = chains;
      },
      setWalletConnectUri(walletConnectUri) {
        state$5.walletConnectUri = walletConnectUri;
      },
      setIsCustomDesktop(isCustomDesktop) {
        state$5.isCustomDesktop = isCustomDesktop;
      },
      setIsCustomMobile(isCustomMobile) {
        state$5.isCustomMobile = isCustomMobile;
      },
      setIsDataLoaded(isDataLoaded) {
        state$5.isDataLoaded = isDataLoaded;
      },
      setIsUiLoaded(isUiLoaded) {
        state$5.isUiLoaded = isUiLoaded;
      },
      setIsAuth(isAuth) {
        state$5.isAuth = isAuth;
      }
    };
    state$4 = proxy({
      projectId: "",
      mobileWallets: void 0,
      desktopWallets: void 0,
      walletImages: void 0,
      chains: void 0,
      enableAuthMode: false,
      enableExplorer: true,
      explorerExcludedWalletIds: void 0,
      explorerRecommendedWalletIds: void 0,
      termsOfServiceUrl: void 0,
      privacyPolicyUrl: void 0
    });
    ConfigCtrl = {
      state: state$4,
      subscribe(callback) {
        return subscribe(state$4, () => callback(state$4));
      },
      setConfig(config) {
        var _a, _b;
        EventsCtrl.initialize();
        OptionsCtrl.setChains(config.chains);
        OptionsCtrl.setIsAuth(Boolean(config.enableAuthMode));
        OptionsCtrl.setIsCustomMobile(Boolean((_a = config.mobileWallets) == null ? void 0 : _a.length));
        OptionsCtrl.setIsCustomDesktop(Boolean((_b = config.desktopWallets) == null ? void 0 : _b.length));
        CoreUtil.setModalVersionInStorage();
        Object.assign(state$4, config);
      }
    };
    __defProp$2 = Object.defineProperty;
    __getOwnPropSymbols$2 = Object.getOwnPropertySymbols;
    __hasOwnProp$2 = Object.prototype.hasOwnProperty;
    __propIsEnum$2 = Object.prototype.propertyIsEnumerable;
    __defNormalProp$2 = (obj, key, value) => key in obj ? __defProp$2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
    __spreadValues$2 = (a5, b6) => {
      for (var prop in b6 || (b6 = {}))
        if (__hasOwnProp$2.call(b6, prop))
          __defNormalProp$2(a5, prop, b6[prop]);
      if (__getOwnPropSymbols$2)
        for (var prop of __getOwnPropSymbols$2(b6)) {
          if (__propIsEnum$2.call(b6, prop))
            __defNormalProp$2(a5, prop, b6[prop]);
        }
      return a5;
    };
    W3M_API = "https://explorer-api.walletconnect.com";
    SDK_TYPE = "wcm";
    SDK_VERSION = `js-${"2.7.0"}`;
    ExplorerUtil = {
      async getDesktopListings(params) {
        return fetchListings("/w3m/v1/getDesktopListings", params);
      },
      async getMobileListings(params) {
        return fetchListings("/w3m/v1/getMobileListings", params);
      },
      async getInjectedListings(params) {
        return fetchListings("/w3m/v1/getInjectedListings", params);
      },
      async getAllListings(params) {
        return fetchListings("/w3m/v1/getAllListings", params);
      },
      getWalletImageUrl(imageId) {
        return `${W3M_API}/w3m/v1/getWalletImage/${imageId}?projectId=${ConfigCtrl.state.projectId}&sdkType=${SDK_TYPE}&sdkVersion=${SDK_VERSION}`;
      },
      getAssetImageUrl(imageId) {
        return `${W3M_API}/w3m/v1/getAssetImage/${imageId}?projectId=${ConfigCtrl.state.projectId}&sdkType=${SDK_TYPE}&sdkVersion=${SDK_VERSION}`;
      }
    };
    __defProp$1 = Object.defineProperty;
    __getOwnPropSymbols$1 = Object.getOwnPropertySymbols;
    __hasOwnProp$1 = Object.prototype.hasOwnProperty;
    __propIsEnum$1 = Object.prototype.propertyIsEnumerable;
    __defNormalProp$1 = (obj, key, value) => key in obj ? __defProp$1(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
    __spreadValues$1 = (a5, b6) => {
      for (var prop in b6 || (b6 = {}))
        if (__hasOwnProp$1.call(b6, prop))
          __defNormalProp$1(a5, prop, b6[prop]);
      if (__getOwnPropSymbols$1)
        for (var prop of __getOwnPropSymbols$1(b6)) {
          if (__propIsEnum$1.call(b6, prop))
            __defNormalProp$1(a5, prop, b6[prop]);
        }
      return a5;
    };
    isMobile = CoreUtil.isMobile();
    state$3 = proxy({
      wallets: { listings: [], total: 0, page: 1 },
      search: { listings: [], total: 0, page: 1 },
      recomendedWallets: []
    });
    ExplorerCtrl = {
      state: state$3,
      async getRecomendedWallets() {
        const { explorerRecommendedWalletIds, explorerExcludedWalletIds } = ConfigCtrl.state;
        if (explorerRecommendedWalletIds === "NONE" || explorerExcludedWalletIds === "ALL" && !explorerRecommendedWalletIds) {
          return state$3.recomendedWallets;
        }
        if (CoreUtil.isArray(explorerRecommendedWalletIds)) {
          const recommendedIds = explorerRecommendedWalletIds.join(",");
          const params = { recommendedIds };
          const { listings } = await ExplorerUtil.getAllListings(params);
          const listingsArr = Object.values(listings);
          listingsArr.sort((a5, b6) => {
            const aIndex = explorerRecommendedWalletIds.indexOf(a5.id);
            const bIndex = explorerRecommendedWalletIds.indexOf(b6.id);
            return aIndex - bIndex;
          });
          state$3.recomendedWallets = listingsArr;
        } else {
          const { chains, isAuth } = OptionsCtrl.state;
          const chainsFilter = chains == null ? void 0 : chains.join(",");
          const isExcluded = CoreUtil.isArray(explorerExcludedWalletIds);
          const params = {
            page: 1,
            sdks: isAuth ? "auth_v1" : void 0,
            entries: CoreUtil.RECOMMENDED_WALLET_AMOUNT,
            chains: chainsFilter,
            version: 2,
            excludedIds: isExcluded ? explorerExcludedWalletIds.join(",") : void 0
          };
          const { listings } = isMobile ? await ExplorerUtil.getMobileListings(params) : await ExplorerUtil.getDesktopListings(params);
          state$3.recomendedWallets = Object.values(listings);
        }
        return state$3.recomendedWallets;
      },
      async getWallets(params) {
        const extendedParams = __spreadValues$1({}, params);
        const { explorerRecommendedWalletIds, explorerExcludedWalletIds } = ConfigCtrl.state;
        const { recomendedWallets } = state$3;
        if (explorerExcludedWalletIds === "ALL") {
          return state$3.wallets;
        }
        if (recomendedWallets.length) {
          extendedParams.excludedIds = recomendedWallets.map((wallet) => wallet.id).join(",");
        } else if (CoreUtil.isArray(explorerRecommendedWalletIds)) {
          extendedParams.excludedIds = explorerRecommendedWalletIds.join(",");
        }
        if (CoreUtil.isArray(explorerExcludedWalletIds)) {
          extendedParams.excludedIds = [extendedParams.excludedIds, explorerExcludedWalletIds].filter(Boolean).join(",");
        }
        if (OptionsCtrl.state.isAuth) {
          extendedParams.sdks = "auth_v1";
        }
        const { page, search } = params;
        const { listings: listingsObj, total } = isMobile ? await ExplorerUtil.getMobileListings(extendedParams) : await ExplorerUtil.getDesktopListings(extendedParams);
        const listings = Object.values(listingsObj);
        const type = search ? "search" : "wallets";
        state$3[type] = {
          listings: [...state$3[type].listings, ...listings],
          total,
          page: page != null ? page : 1
        };
        return { listings, total };
      },
      getWalletImageUrl(imageId) {
        return ExplorerUtil.getWalletImageUrl(imageId);
      },
      getAssetImageUrl(imageId) {
        return ExplorerUtil.getAssetImageUrl(imageId);
      },
      resetSearch() {
        state$3.search = { listings: [], total: 0, page: 1 };
      }
    };
    state$2 = proxy({
      open: false
    });
    ModalCtrl = {
      state: state$2,
      subscribe(callback) {
        return subscribe(state$2, () => callback(state$2));
      },
      async open(options) {
        return new Promise((resolve) => {
          const { isUiLoaded, isDataLoaded } = OptionsCtrl.state;
          CoreUtil.removeWalletConnectDeepLink();
          OptionsCtrl.setWalletConnectUri(options == null ? void 0 : options.uri);
          OptionsCtrl.setChains(options == null ? void 0 : options.chains);
          RouterCtrl.reset("ConnectWallet");
          if (isUiLoaded && isDataLoaded) {
            state$2.open = true;
            resolve();
          } else {
            const interval = setInterval(() => {
              const opts = OptionsCtrl.state;
              if (opts.isUiLoaded && opts.isDataLoaded) {
                clearInterval(interval);
                state$2.open = true;
                resolve();
              }
            }, 200);
          }
        });
      },
      close() {
        state$2.open = false;
      }
    };
    __defProp2 = Object.defineProperty;
    __getOwnPropSymbols = Object.getOwnPropertySymbols;
    __hasOwnProp2 = Object.prototype.hasOwnProperty;
    __propIsEnum = Object.prototype.propertyIsEnumerable;
    __defNormalProp = (obj, key, value) => key in obj ? __defProp2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
    __spreadValues = (a5, b6) => {
      for (var prop in b6 || (b6 = {}))
        if (__hasOwnProp2.call(b6, prop))
          __defNormalProp(a5, prop, b6[prop]);
      if (__getOwnPropSymbols)
        for (var prop of __getOwnPropSymbols(b6)) {
          if (__propIsEnum.call(b6, prop))
            __defNormalProp(a5, prop, b6[prop]);
        }
      return a5;
    };
    state$1 = proxy({
      themeMode: isDarkMode() ? "dark" : "light"
    });
    ThemeCtrl = {
      state: state$1,
      subscribe(callback) {
        return subscribe(state$1, () => callback(state$1));
      },
      setThemeConfig(theme) {
        const { themeMode, themeVariables } = theme;
        if (themeMode) {
          state$1.themeMode = themeMode;
        }
        if (themeVariables) {
          state$1.themeVariables = __spreadValues({}, themeVariables);
        }
      }
    };
    state = proxy({
      open: false,
      message: "",
      variant: "success"
    });
    ToastCtrl = {
      state,
      subscribe(callback) {
        return subscribe(state, () => callback(state));
      },
      openToast(message, variant) {
        state.open = true;
        state.message = message;
        state.variant = variant;
      },
      closeToast() {
        state.open = false;
      }
    };
  }
});

// node_modules/@lit/reactive-element/css-tag.js
var t2, e3, s4, n5, o4, r3, i4, S4, c7;
var init_css_tag = __esm({
  "node_modules/@lit/reactive-element/css-tag.js"() {
    t2 = window;
    e3 = t2.ShadowRoot && (void 0 === t2.ShadyCSS || t2.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
    s4 = Symbol();
    n5 = /* @__PURE__ */ new WeakMap();
    o4 = class {
      constructor(t6, e10, n11) {
        if (this._$cssResult$ = true, n11 !== s4) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
        this.cssText = t6, this.t = e10;
      }
      get styleSheet() {
        let t6 = this.o;
        const s8 = this.t;
        if (e3 && void 0 === t6) {
          const e10 = void 0 !== s8 && 1 === s8.length;
          e10 && (t6 = n5.get(s8)), void 0 === t6 && ((this.o = t6 = new CSSStyleSheet()).replaceSync(this.cssText), e10 && n5.set(s8, t6));
        }
        return t6;
      }
      toString() {
        return this.cssText;
      }
    };
    r3 = (t6) => new o4("string" == typeof t6 ? t6 : t6 + "", void 0, s4);
    i4 = (t6, ...e10) => {
      const n11 = 1 === t6.length ? t6[0] : e10.reduce((e11, s8, n12) => e11 + ((t7) => {
        if (true === t7._$cssResult$) return t7.cssText;
        if ("number" == typeof t7) return t7;
        throw Error("Value passed to 'css' function must be a 'css' function result: " + t7 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
      })(s8) + t6[n12 + 1], t6[0]);
      return new o4(n11, t6, s4);
    };
    S4 = (s8, n11) => {
      e3 ? s8.adoptedStyleSheets = n11.map((t6) => t6 instanceof CSSStyleSheet ? t6 : t6.styleSheet) : n11.forEach((e10) => {
        const n12 = document.createElement("style"), o10 = t2.litNonce;
        void 0 !== o10 && n12.setAttribute("nonce", o10), n12.textContent = e10.cssText, s8.appendChild(n12);
      });
    };
    c7 = e3 ? (t6) => t6 : (t6) => t6 instanceof CSSStyleSheet ? ((t7) => {
      let e10 = "";
      for (const s8 of t7.cssRules) e10 += s8.cssText;
      return r3(e10);
    })(t6) : t6;
  }
});

// node_modules/@lit/reactive-element/reactive-element.js
var s5, e4, r4, h6, o5, n6, a3, l7, d4, u2;
var init_reactive_element = __esm({
  "node_modules/@lit/reactive-element/reactive-element.js"() {
    init_css_tag();
    init_css_tag();
    e4 = window;
    r4 = e4.trustedTypes;
    h6 = r4 ? r4.emptyScript : "";
    o5 = e4.reactiveElementPolyfillSupport;
    n6 = { toAttribute(t6, i8) {
      switch (i8) {
        case Boolean:
          t6 = t6 ? h6 : null;
          break;
        case Object:
        case Array:
          t6 = null == t6 ? t6 : JSON.stringify(t6);
      }
      return t6;
    }, fromAttribute(t6, i8) {
      let s8 = t6;
      switch (i8) {
        case Boolean:
          s8 = null !== t6;
          break;
        case Number:
          s8 = null === t6 ? null : Number(t6);
          break;
        case Object:
        case Array:
          try {
            s8 = JSON.parse(t6);
          } catch (t7) {
            s8 = null;
          }
      }
      return s8;
    } };
    a3 = (t6, i8) => i8 !== t6 && (i8 == i8 || t6 == t6);
    l7 = { attribute: true, type: String, converter: n6, reflect: false, hasChanged: a3 };
    d4 = "finalized";
    u2 = class extends HTMLElement {
      constructor() {
        super(), this._$Ei = /* @__PURE__ */ new Map(), this.isUpdatePending = false, this.hasUpdated = false, this._$El = null, this._$Eu();
      }
      static addInitializer(t6) {
        var i8;
        this.finalize(), (null !== (i8 = this.h) && void 0 !== i8 ? i8 : this.h = []).push(t6);
      }
      static get observedAttributes() {
        this.finalize();
        const t6 = [];
        return this.elementProperties.forEach((i8, s8) => {
          const e10 = this._$Ep(s8, i8);
          void 0 !== e10 && (this._$Ev.set(e10, s8), t6.push(e10));
        }), t6;
      }
      static createProperty(t6, i8 = l7) {
        if (i8.state && (i8.attribute = false), this.finalize(), this.elementProperties.set(t6, i8), !i8.noAccessor && !this.prototype.hasOwnProperty(t6)) {
          const s8 = "symbol" == typeof t6 ? Symbol() : "__" + t6, e10 = this.getPropertyDescriptor(t6, s8, i8);
          void 0 !== e10 && Object.defineProperty(this.prototype, t6, e10);
        }
      }
      static getPropertyDescriptor(t6, i8, s8) {
        return { get() {
          return this[i8];
        }, set(e10) {
          const r6 = this[t6];
          this[i8] = e10, this.requestUpdate(t6, r6, s8);
        }, configurable: true, enumerable: true };
      }
      static getPropertyOptions(t6) {
        return this.elementProperties.get(t6) || l7;
      }
      static finalize() {
        if (this.hasOwnProperty(d4)) return false;
        this[d4] = true;
        const t6 = Object.getPrototypeOf(this);
        if (t6.finalize(), void 0 !== t6.h && (this.h = [...t6.h]), this.elementProperties = new Map(t6.elementProperties), this._$Ev = /* @__PURE__ */ new Map(), this.hasOwnProperty("properties")) {
          const t7 = this.properties, i8 = [...Object.getOwnPropertyNames(t7), ...Object.getOwnPropertySymbols(t7)];
          for (const s8 of i8) this.createProperty(s8, t7[s8]);
        }
        return this.elementStyles = this.finalizeStyles(this.styles), true;
      }
      static finalizeStyles(i8) {
        const s8 = [];
        if (Array.isArray(i8)) {
          const e10 = new Set(i8.flat(1 / 0).reverse());
          for (const i9 of e10) s8.unshift(c7(i9));
        } else void 0 !== i8 && s8.push(c7(i8));
        return s8;
      }
      static _$Ep(t6, i8) {
        const s8 = i8.attribute;
        return false === s8 ? void 0 : "string" == typeof s8 ? s8 : "string" == typeof t6 ? t6.toLowerCase() : void 0;
      }
      _$Eu() {
        var t6;
        this._$E_ = new Promise((t7) => this.enableUpdating = t7), this._$AL = /* @__PURE__ */ new Map(), this._$Eg(), this.requestUpdate(), null === (t6 = this.constructor.h) || void 0 === t6 || t6.forEach((t7) => t7(this));
      }
      addController(t6) {
        var i8, s8;
        (null !== (i8 = this._$ES) && void 0 !== i8 ? i8 : this._$ES = []).push(t6), void 0 !== this.renderRoot && this.isConnected && (null === (s8 = t6.hostConnected) || void 0 === s8 || s8.call(t6));
      }
      removeController(t6) {
        var i8;
        null === (i8 = this._$ES) || void 0 === i8 || i8.splice(this._$ES.indexOf(t6) >>> 0, 1);
      }
      _$Eg() {
        this.constructor.elementProperties.forEach((t6, i8) => {
          this.hasOwnProperty(i8) && (this._$Ei.set(i8, this[i8]), delete this[i8]);
        });
      }
      createRenderRoot() {
        var t6;
        const s8 = null !== (t6 = this.shadowRoot) && void 0 !== t6 ? t6 : this.attachShadow(this.constructor.shadowRootOptions);
        return S4(s8, this.constructor.elementStyles), s8;
      }
      connectedCallback() {
        var t6;
        void 0 === this.renderRoot && (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), null === (t6 = this._$ES) || void 0 === t6 || t6.forEach((t7) => {
          var i8;
          return null === (i8 = t7.hostConnected) || void 0 === i8 ? void 0 : i8.call(t7);
        });
      }
      enableUpdating(t6) {
      }
      disconnectedCallback() {
        var t6;
        null === (t6 = this._$ES) || void 0 === t6 || t6.forEach((t7) => {
          var i8;
          return null === (i8 = t7.hostDisconnected) || void 0 === i8 ? void 0 : i8.call(t7);
        });
      }
      attributeChangedCallback(t6, i8, s8) {
        this._$AK(t6, s8);
      }
      _$EO(t6, i8, s8 = l7) {
        var e10;
        const r6 = this.constructor._$Ep(t6, s8);
        if (void 0 !== r6 && true === s8.reflect) {
          const h8 = (void 0 !== (null === (e10 = s8.converter) || void 0 === e10 ? void 0 : e10.toAttribute) ? s8.converter : n6).toAttribute(i8, s8.type);
          this._$El = t6, null == h8 ? this.removeAttribute(r6) : this.setAttribute(r6, h8), this._$El = null;
        }
      }
      _$AK(t6, i8) {
        var s8;
        const e10 = this.constructor, r6 = e10._$Ev.get(t6);
        if (void 0 !== r6 && this._$El !== r6) {
          const t7 = e10.getPropertyOptions(r6), h8 = "function" == typeof t7.converter ? { fromAttribute: t7.converter } : void 0 !== (null === (s8 = t7.converter) || void 0 === s8 ? void 0 : s8.fromAttribute) ? t7.converter : n6;
          this._$El = r6, this[r6] = h8.fromAttribute(i8, t7.type), this._$El = null;
        }
      }
      requestUpdate(t6, i8, s8) {
        let e10 = true;
        void 0 !== t6 && (((s8 = s8 || this.constructor.getPropertyOptions(t6)).hasChanged || a3)(this[t6], i8) ? (this._$AL.has(t6) || this._$AL.set(t6, i8), true === s8.reflect && this._$El !== t6 && (void 0 === this._$EC && (this._$EC = /* @__PURE__ */ new Map()), this._$EC.set(t6, s8))) : e10 = false), !this.isUpdatePending && e10 && (this._$E_ = this._$Ej());
      }
      async _$Ej() {
        this.isUpdatePending = true;
        try {
          await this._$E_;
        } catch (t7) {
          Promise.reject(t7);
        }
        const t6 = this.scheduleUpdate();
        return null != t6 && await t6, !this.isUpdatePending;
      }
      scheduleUpdate() {
        return this.performUpdate();
      }
      performUpdate() {
        var t6;
        if (!this.isUpdatePending) return;
        this.hasUpdated, this._$Ei && (this._$Ei.forEach((t7, i9) => this[i9] = t7), this._$Ei = void 0);
        let i8 = false;
        const s8 = this._$AL;
        try {
          i8 = this.shouldUpdate(s8), i8 ? (this.willUpdate(s8), null === (t6 = this._$ES) || void 0 === t6 || t6.forEach((t7) => {
            var i9;
            return null === (i9 = t7.hostUpdate) || void 0 === i9 ? void 0 : i9.call(t7);
          }), this.update(s8)) : this._$Ek();
        } catch (t7) {
          throw i8 = false, this._$Ek(), t7;
        }
        i8 && this._$AE(s8);
      }
      willUpdate(t6) {
      }
      _$AE(t6) {
        var i8;
        null === (i8 = this._$ES) || void 0 === i8 || i8.forEach((t7) => {
          var i9;
          return null === (i9 = t7.hostUpdated) || void 0 === i9 ? void 0 : i9.call(t7);
        }), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t6)), this.updated(t6);
      }
      _$Ek() {
        this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
      }
      get updateComplete() {
        return this.getUpdateComplete();
      }
      getUpdateComplete() {
        return this._$E_;
      }
      shouldUpdate(t6) {
        return true;
      }
      update(t6) {
        void 0 !== this._$EC && (this._$EC.forEach((t7, i8) => this._$EO(i8, this[i8], t7)), this._$EC = void 0), this._$Ek();
      }
      updated(t6) {
      }
      firstUpdated(t6) {
      }
    };
    u2[d4] = true, u2.elementProperties = /* @__PURE__ */ new Map(), u2.elementStyles = [], u2.shadowRootOptions = { mode: "open" }, null == o5 || o5({ ReactiveElement: u2 }), (null !== (s5 = e4.reactiveElementVersions) && void 0 !== s5 ? s5 : e4.reactiveElementVersions = []).push("1.6.3");
  }
});

// node_modules/lit-html/lit-html.js
function P4(t6, i8) {
  if (!Array.isArray(t6) || !t6.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e5 ? e5.createHTML(i8) : i8;
}
function S5(t6, i8, s8 = t6, e10) {
  var o10, n11, l12, h8;
  if (i8 === T3) return i8;
  let r6 = void 0 !== e10 ? null === (o10 = s8._$Co) || void 0 === o10 ? void 0 : o10[e10] : s8._$Cl;
  const u4 = d5(i8) ? void 0 : i8._$litDirective$;
  return (null == r6 ? void 0 : r6.constructor) !== u4 && (null === (n11 = null == r6 ? void 0 : r6._$AO) || void 0 === n11 || n11.call(r6, false), void 0 === u4 ? r6 = void 0 : (r6 = new u4(t6), r6._$AT(t6, s8, e10)), void 0 !== e10 ? (null !== (l12 = (h8 = s8)._$Co) && void 0 !== l12 ? l12 : h8._$Co = [])[e10] = r6 : s8._$Cl = r6), void 0 !== r6 && (i8 = S5(t6, r6._$AS(t6, i8.values), r6, e10)), i8;
}
var t3, i5, s6, e5, o6, n7, l8, h7, r5, u3, d5, c8, v6, a4, f5, _3, m3, p4, g3, $3, y6, w4, x4, b5, T3, A3, E5, C5, V4, N11, M4, R3, k6, H3, I3, L3, z4, Z2, B3, D2;
var init_lit_html = __esm({
  "node_modules/lit-html/lit-html.js"() {
    i5 = window;
    s6 = i5.trustedTypes;
    e5 = s6 ? s6.createPolicy("lit-html", { createHTML: (t6) => t6 }) : void 0;
    o6 = "$lit$";
    n7 = `lit$${(Math.random() + "").slice(9)}$`;
    l8 = "?" + n7;
    h7 = `<${l8}>`;
    r5 = document;
    u3 = () => r5.createComment("");
    d5 = (t6) => null === t6 || "object" != typeof t6 && "function" != typeof t6;
    c8 = Array.isArray;
    v6 = (t6) => c8(t6) || "function" == typeof (null == t6 ? void 0 : t6[Symbol.iterator]);
    a4 = "[ 	\n\f\r]";
    f5 = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
    _3 = /-->/g;
    m3 = />/g;
    p4 = RegExp(`>|${a4}(?:([^\\s"'>=/]+)(${a4}*=${a4}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
    g3 = /'/g;
    $3 = /"/g;
    y6 = /^(?:script|style|textarea|title)$/i;
    w4 = (t6) => (i8, ...s8) => ({ _$litType$: t6, strings: i8, values: s8 });
    x4 = w4(1);
    b5 = w4(2);
    T3 = Symbol.for("lit-noChange");
    A3 = Symbol.for("lit-nothing");
    E5 = /* @__PURE__ */ new WeakMap();
    C5 = r5.createTreeWalker(r5, 129, null, false);
    V4 = (t6, i8) => {
      const s8 = t6.length - 1, e10 = [];
      let l12, r6 = 2 === i8 ? "<svg>" : "", u4 = f5;
      for (let i9 = 0; i9 < s8; i9++) {
        const s9 = t6[i9];
        let d6, c9, v7 = -1, a5 = 0;
        for (; a5 < s9.length && (u4.lastIndex = a5, c9 = u4.exec(s9), null !== c9); ) a5 = u4.lastIndex, u4 === f5 ? "!--" === c9[1] ? u4 = _3 : void 0 !== c9[1] ? u4 = m3 : void 0 !== c9[2] ? (y6.test(c9[2]) && (l12 = RegExp("</" + c9[2], "g")), u4 = p4) : void 0 !== c9[3] && (u4 = p4) : u4 === p4 ? ">" === c9[0] ? (u4 = null != l12 ? l12 : f5, v7 = -1) : void 0 === c9[1] ? v7 = -2 : (v7 = u4.lastIndex - c9[2].length, d6 = c9[1], u4 = void 0 === c9[3] ? p4 : '"' === c9[3] ? $3 : g3) : u4 === $3 || u4 === g3 ? u4 = p4 : u4 === _3 || u4 === m3 ? u4 = f5 : (u4 = p4, l12 = void 0);
        const w5 = u4 === p4 && t6[i9 + 1].startsWith("/>") ? " " : "";
        r6 += u4 === f5 ? s9 + h7 : v7 >= 0 ? (e10.push(d6), s9.slice(0, v7) + o6 + s9.slice(v7) + n7 + w5) : s9 + n7 + (-2 === v7 ? (e10.push(void 0), i9) : w5);
      }
      return [P4(t6, r6 + (t6[s8] || "<?>") + (2 === i8 ? "</svg>" : "")), e10];
    };
    N11 = class _N {
      constructor({ strings: t6, _$litType$: i8 }, e10) {
        let h8;
        this.parts = [];
        let r6 = 0, d6 = 0;
        const c9 = t6.length - 1, v7 = this.parts, [a5, f6] = V4(t6, i8);
        if (this.el = _N.createElement(a5, e10), C5.currentNode = this.el.content, 2 === i8) {
          const t7 = this.el.content, i9 = t7.firstChild;
          i9.remove(), t7.append(...i9.childNodes);
        }
        for (; null !== (h8 = C5.nextNode()) && v7.length < c9; ) {
          if (1 === h8.nodeType) {
            if (h8.hasAttributes()) {
              const t7 = [];
              for (const i9 of h8.getAttributeNames()) if (i9.endsWith(o6) || i9.startsWith(n7)) {
                const s8 = f6[d6++];
                if (t7.push(i9), void 0 !== s8) {
                  const t8 = h8.getAttribute(s8.toLowerCase() + o6).split(n7), i10 = /([.?@])?(.*)/.exec(s8);
                  v7.push({ type: 1, index: r6, name: i10[2], strings: t8, ctor: "." === i10[1] ? H3 : "?" === i10[1] ? L3 : "@" === i10[1] ? z4 : k6 });
                } else v7.push({ type: 6, index: r6 });
              }
              for (const i9 of t7) h8.removeAttribute(i9);
            }
            if (y6.test(h8.tagName)) {
              const t7 = h8.textContent.split(n7), i9 = t7.length - 1;
              if (i9 > 0) {
                h8.textContent = s6 ? s6.emptyScript : "";
                for (let s8 = 0; s8 < i9; s8++) h8.append(t7[s8], u3()), C5.nextNode(), v7.push({ type: 2, index: ++r6 });
                h8.append(t7[i9], u3());
              }
            }
          } else if (8 === h8.nodeType) if (h8.data === l8) v7.push({ type: 2, index: r6 });
          else {
            let t7 = -1;
            for (; -1 !== (t7 = h8.data.indexOf(n7, t7 + 1)); ) v7.push({ type: 7, index: r6 }), t7 += n7.length - 1;
          }
          r6++;
        }
      }
      static createElement(t6, i8) {
        const s8 = r5.createElement("template");
        return s8.innerHTML = t6, s8;
      }
    };
    M4 = class {
      constructor(t6, i8) {
        this._$AV = [], this._$AN = void 0, this._$AD = t6, this._$AM = i8;
      }
      get parentNode() {
        return this._$AM.parentNode;
      }
      get _$AU() {
        return this._$AM._$AU;
      }
      u(t6) {
        var i8;
        const { el: { content: s8 }, parts: e10 } = this._$AD, o10 = (null !== (i8 = null == t6 ? void 0 : t6.creationScope) && void 0 !== i8 ? i8 : r5).importNode(s8, true);
        C5.currentNode = o10;
        let n11 = C5.nextNode(), l12 = 0, h8 = 0, u4 = e10[0];
        for (; void 0 !== u4; ) {
          if (l12 === u4.index) {
            let i9;
            2 === u4.type ? i9 = new R3(n11, n11.nextSibling, this, t6) : 1 === u4.type ? i9 = new u4.ctor(n11, u4.name, u4.strings, this, t6) : 6 === u4.type && (i9 = new Z2(n11, this, t6)), this._$AV.push(i9), u4 = e10[++h8];
          }
          l12 !== (null == u4 ? void 0 : u4.index) && (n11 = C5.nextNode(), l12++);
        }
        return C5.currentNode = r5, o10;
      }
      v(t6) {
        let i8 = 0;
        for (const s8 of this._$AV) void 0 !== s8 && (void 0 !== s8.strings ? (s8._$AI(t6, s8, i8), i8 += s8.strings.length - 2) : s8._$AI(t6[i8])), i8++;
      }
    };
    R3 = class _R {
      constructor(t6, i8, s8, e10) {
        var o10;
        this.type = 2, this._$AH = A3, this._$AN = void 0, this._$AA = t6, this._$AB = i8, this._$AM = s8, this.options = e10, this._$Cp = null === (o10 = null == e10 ? void 0 : e10.isConnected) || void 0 === o10 || o10;
      }
      get _$AU() {
        var t6, i8;
        return null !== (i8 = null === (t6 = this._$AM) || void 0 === t6 ? void 0 : t6._$AU) && void 0 !== i8 ? i8 : this._$Cp;
      }
      get parentNode() {
        let t6 = this._$AA.parentNode;
        const i8 = this._$AM;
        return void 0 !== i8 && 11 === (null == t6 ? void 0 : t6.nodeType) && (t6 = i8.parentNode), t6;
      }
      get startNode() {
        return this._$AA;
      }
      get endNode() {
        return this._$AB;
      }
      _$AI(t6, i8 = this) {
        t6 = S5(this, t6, i8), d5(t6) ? t6 === A3 || null == t6 || "" === t6 ? (this._$AH !== A3 && this._$AR(), this._$AH = A3) : t6 !== this._$AH && t6 !== T3 && this._(t6) : void 0 !== t6._$litType$ ? this.g(t6) : void 0 !== t6.nodeType ? this.$(t6) : v6(t6) ? this.T(t6) : this._(t6);
      }
      k(t6) {
        return this._$AA.parentNode.insertBefore(t6, this._$AB);
      }
      $(t6) {
        this._$AH !== t6 && (this._$AR(), this._$AH = this.k(t6));
      }
      _(t6) {
        this._$AH !== A3 && d5(this._$AH) ? this._$AA.nextSibling.data = t6 : this.$(r5.createTextNode(t6)), this._$AH = t6;
      }
      g(t6) {
        var i8;
        const { values: s8, _$litType$: e10 } = t6, o10 = "number" == typeof e10 ? this._$AC(t6) : (void 0 === e10.el && (e10.el = N11.createElement(P4(e10.h, e10.h[0]), this.options)), e10);
        if ((null === (i8 = this._$AH) || void 0 === i8 ? void 0 : i8._$AD) === o10) this._$AH.v(s8);
        else {
          const t7 = new M4(o10, this), i9 = t7.u(this.options);
          t7.v(s8), this.$(i9), this._$AH = t7;
        }
      }
      _$AC(t6) {
        let i8 = E5.get(t6.strings);
        return void 0 === i8 && E5.set(t6.strings, i8 = new N11(t6)), i8;
      }
      T(t6) {
        c8(this._$AH) || (this._$AH = [], this._$AR());
        const i8 = this._$AH;
        let s8, e10 = 0;
        for (const o10 of t6) e10 === i8.length ? i8.push(s8 = new _R(this.k(u3()), this.k(u3()), this, this.options)) : s8 = i8[e10], s8._$AI(o10), e10++;
        e10 < i8.length && (this._$AR(s8 && s8._$AB.nextSibling, e10), i8.length = e10);
      }
      _$AR(t6 = this._$AA.nextSibling, i8) {
        var s8;
        for (null === (s8 = this._$AP) || void 0 === s8 || s8.call(this, false, true, i8); t6 && t6 !== this._$AB; ) {
          const i9 = t6.nextSibling;
          t6.remove(), t6 = i9;
        }
      }
      setConnected(t6) {
        var i8;
        void 0 === this._$AM && (this._$Cp = t6, null === (i8 = this._$AP) || void 0 === i8 || i8.call(this, t6));
      }
    };
    k6 = class {
      constructor(t6, i8, s8, e10, o10) {
        this.type = 1, this._$AH = A3, this._$AN = void 0, this.element = t6, this.name = i8, this._$AM = e10, this.options = o10, s8.length > 2 || "" !== s8[0] || "" !== s8[1] ? (this._$AH = Array(s8.length - 1).fill(new String()), this.strings = s8) : this._$AH = A3;
      }
      get tagName() {
        return this.element.tagName;
      }
      get _$AU() {
        return this._$AM._$AU;
      }
      _$AI(t6, i8 = this, s8, e10) {
        const o10 = this.strings;
        let n11 = false;
        if (void 0 === o10) t6 = S5(this, t6, i8, 0), n11 = !d5(t6) || t6 !== this._$AH && t6 !== T3, n11 && (this._$AH = t6);
        else {
          const e11 = t6;
          let l12, h8;
          for (t6 = o10[0], l12 = 0; l12 < o10.length - 1; l12++) h8 = S5(this, e11[s8 + l12], i8, l12), h8 === T3 && (h8 = this._$AH[l12]), n11 || (n11 = !d5(h8) || h8 !== this._$AH[l12]), h8 === A3 ? t6 = A3 : t6 !== A3 && (t6 += (null != h8 ? h8 : "") + o10[l12 + 1]), this._$AH[l12] = h8;
        }
        n11 && !e10 && this.j(t6);
      }
      j(t6) {
        t6 === A3 ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, null != t6 ? t6 : "");
      }
    };
    H3 = class extends k6 {
      constructor() {
        super(...arguments), this.type = 3;
      }
      j(t6) {
        this.element[this.name] = t6 === A3 ? void 0 : t6;
      }
    };
    I3 = s6 ? s6.emptyScript : "";
    L3 = class extends k6 {
      constructor() {
        super(...arguments), this.type = 4;
      }
      j(t6) {
        t6 && t6 !== A3 ? this.element.setAttribute(this.name, I3) : this.element.removeAttribute(this.name);
      }
    };
    z4 = class extends k6 {
      constructor(t6, i8, s8, e10, o10) {
        super(t6, i8, s8, e10, o10), this.type = 5;
      }
      _$AI(t6, i8 = this) {
        var s8;
        if ((t6 = null !== (s8 = S5(this, t6, i8, 0)) && void 0 !== s8 ? s8 : A3) === T3) return;
        const e10 = this._$AH, o10 = t6 === A3 && e10 !== A3 || t6.capture !== e10.capture || t6.once !== e10.once || t6.passive !== e10.passive, n11 = t6 !== A3 && (e10 === A3 || o10);
        o10 && this.element.removeEventListener(this.name, this, e10), n11 && this.element.addEventListener(this.name, this, t6), this._$AH = t6;
      }
      handleEvent(t6) {
        var i8, s8;
        "function" == typeof this._$AH ? this._$AH.call(null !== (s8 = null === (i8 = this.options) || void 0 === i8 ? void 0 : i8.host) && void 0 !== s8 ? s8 : this.element, t6) : this._$AH.handleEvent(t6);
      }
    };
    Z2 = class {
      constructor(t6, i8, s8) {
        this.element = t6, this.type = 6, this._$AN = void 0, this._$AM = i8, this.options = s8;
      }
      get _$AU() {
        return this._$AM._$AU;
      }
      _$AI(t6) {
        S5(this, t6);
      }
    };
    B3 = i5.litHtmlPolyfillSupport;
    null == B3 || B3(N11, R3), (null !== (t3 = i5.litHtmlVersions) && void 0 !== t3 ? t3 : i5.litHtmlVersions = []).push("2.8.0");
    D2 = (t6, i8, s8) => {
      var e10, o10;
      const n11 = null !== (e10 = null == s8 ? void 0 : s8.renderBefore) && void 0 !== e10 ? e10 : i8;
      let l12 = n11._$litPart$;
      if (void 0 === l12) {
        const t7 = null !== (o10 = null == s8 ? void 0 : s8.renderBefore) && void 0 !== o10 ? o10 : null;
        n11._$litPart$ = l12 = new R3(i8.insertBefore(u3(), t7), t7, void 0, null != s8 ? s8 : {});
      }
      return l12._$AI(t6), l12;
    };
  }
});

// node_modules/lit-element/lit-element.js
var l9, o7, s7, n8;
var init_lit_element = __esm({
  "node_modules/lit-element/lit-element.js"() {
    init_reactive_element();
    init_reactive_element();
    init_lit_html();
    init_lit_html();
    s7 = class extends u2 {
      constructor() {
        super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
      }
      createRenderRoot() {
        var t6, e10;
        const i8 = super.createRenderRoot();
        return null !== (t6 = (e10 = this.renderOptions).renderBefore) && void 0 !== t6 || (e10.renderBefore = i8.firstChild), i8;
      }
      update(t6) {
        const i8 = this.render();
        this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t6), this._$Do = D2(i8, this.renderRoot, this.renderOptions);
      }
      connectedCallback() {
        var t6;
        super.connectedCallback(), null === (t6 = this._$Do) || void 0 === t6 || t6.setConnected(true);
      }
      disconnectedCallback() {
        var t6;
        super.disconnectedCallback(), null === (t6 = this._$Do) || void 0 === t6 || t6.setConnected(false);
      }
      render() {
        return T3;
      }
    };
    s7.finalized = true, s7._$litElement$ = true, null === (l9 = globalThis.litElementHydrateSupport) || void 0 === l9 || l9.call(globalThis, { LitElement: s7 });
    n8 = globalThis.litElementPolyfillSupport;
    null == n8 || n8({ LitElement: s7 });
    (null !== (o7 = globalThis.litElementVersions) && void 0 !== o7 ? o7 : globalThis.litElementVersions = []).push("3.3.3");
  }
});

// node_modules/lit-html/is-server.js
var init_is_server = __esm({
  "node_modules/lit-html/is-server.js"() {
  }
});

// node_modules/lit/index.js
var init_lit = __esm({
  "node_modules/lit/index.js"() {
    init_reactive_element();
    init_lit_html();
    init_lit_element();
    init_is_server();
  }
});

// node_modules/@lit/reactive-element/decorators/custom-element.js
var e6;
var init_custom_element = __esm({
  "node_modules/@lit/reactive-element/decorators/custom-element.js"() {
    e6 = (e10) => (n11) => "function" == typeof n11 ? ((e11, n12) => (customElements.define(e11, n12), n12))(e10, n11) : ((e11, n12) => {
      const { kind: t6, elements: s8 } = n12;
      return { kind: t6, elements: s8, finisher(n13) {
        customElements.define(e11, n13);
      } };
    })(e10, n11);
  }
});

// node_modules/@lit/reactive-element/decorators/property.js
function n9(n11) {
  return (t6, o10) => void 0 !== o10 ? e7(n11, t6, o10) : i6(n11, t6);
}
var i6, e7;
var init_property = __esm({
  "node_modules/@lit/reactive-element/decorators/property.js"() {
    i6 = (i8, e10) => "method" === e10.kind && e10.descriptor && !("value" in e10.descriptor) ? { ...e10, finisher(n11) {
      n11.createProperty(e10.key, i8);
    } } : { kind: "field", key: Symbol(), placement: "own", descriptor: {}, originalKey: e10.key, initializer() {
      "function" == typeof e10.initializer && (this[e10.key] = e10.initializer.call(this));
    }, finisher(n11) {
      n11.createProperty(e10.key, i8);
    } };
    e7 = (i8, e10, n11) => {
      e10.constructor.createProperty(n11, i8);
    };
  }
});

// node_modules/@lit/reactive-element/decorators/state.js
function t4(t6) {
  return n9({ ...t6, state: true });
}
var init_state = __esm({
  "node_modules/@lit/reactive-element/decorators/state.js"() {
    init_property();
  }
});

// node_modules/@lit/reactive-element/decorators/base.js
var init_base2 = __esm({
  "node_modules/@lit/reactive-element/decorators/base.js"() {
  }
});

// node_modules/@lit/reactive-element/decorators/event-options.js
var init_event_options = __esm({
  "node_modules/@lit/reactive-element/decorators/event-options.js"() {
    init_base2();
  }
});

// node_modules/@lit/reactive-element/decorators/query.js
var init_query = __esm({
  "node_modules/@lit/reactive-element/decorators/query.js"() {
    init_base2();
  }
});

// node_modules/@lit/reactive-element/decorators/query-all.js
var init_query_all = __esm({
  "node_modules/@lit/reactive-element/decorators/query-all.js"() {
    init_base2();
  }
});

// node_modules/@lit/reactive-element/decorators/query-async.js
var init_query_async = __esm({
  "node_modules/@lit/reactive-element/decorators/query-async.js"() {
    init_base2();
  }
});

// node_modules/@lit/reactive-element/decorators/query-assigned-elements.js
var n10, e8;
var init_query_assigned_elements = __esm({
  "node_modules/@lit/reactive-element/decorators/query-assigned-elements.js"() {
    init_base2();
    e8 = null != (null === (n10 = window.HTMLSlotElement) || void 0 === n10 ? void 0 : n10.prototype.assignedElements) ? (o10, n11) => o10.assignedElements(n11) : (o10, n11) => o10.assignedNodes(n11).filter((o11) => o11.nodeType === Node.ELEMENT_NODE);
  }
});

// node_modules/@lit/reactive-element/decorators/query-assigned-nodes.js
var init_query_assigned_nodes = __esm({
  "node_modules/@lit/reactive-element/decorators/query-assigned-nodes.js"() {
    init_base2();
    init_query_assigned_elements();
  }
});

// node_modules/lit/decorators.js
var init_decorators = __esm({
  "node_modules/lit/decorators.js"() {
    init_custom_element();
    init_property();
    init_state();
    init_event_options();
    init_query();
    init_query_all();
    init_query_async();
    init_query_assigned_elements();
    init_query_assigned_nodes();
  }
});

// node_modules/lit-html/directive.js
var t5, e9, i7;
var init_directive = __esm({
  "node_modules/lit-html/directive.js"() {
    t5 = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4, EVENT: 5, ELEMENT: 6 };
    e9 = (t6) => (...e10) => ({ _$litDirective$: t6, values: e10 });
    i7 = class {
      constructor(t6) {
      }
      get _$AU() {
        return this._$AM._$AU;
      }
      _$AT(t6, e10, i8) {
        this._$Ct = t6, this._$AM = e10, this._$Ci = i8;
      }
      _$AS(t6, e10) {
        return this.update(t6, e10);
      }
      update(t6, e10) {
        return this.render(...e10);
      }
    };
  }
});

// node_modules/lit-html/directives/class-map.js
var o9;
var init_class_map = __esm({
  "node_modules/lit-html/directives/class-map.js"() {
    init_lit_html();
    init_directive();
    o9 = e9(class extends i7 {
      constructor(t6) {
        var i8;
        if (super(t6), t6.type !== t5.ATTRIBUTE || "class" !== t6.name || (null === (i8 = t6.strings) || void 0 === i8 ? void 0 : i8.length) > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
      }
      render(t6) {
        return " " + Object.keys(t6).filter((i8) => t6[i8]).join(" ") + " ";
      }
      update(i8, [s8]) {
        var r6, o10;
        if (void 0 === this.it) {
          this.it = /* @__PURE__ */ new Set(), void 0 !== i8.strings && (this.nt = new Set(i8.strings.join(" ").split(/\s/).filter((t6) => "" !== t6)));
          for (const t6 in s8) s8[t6] && !(null === (r6 = this.nt) || void 0 === r6 ? void 0 : r6.has(t6)) && this.it.add(t6);
          return this.render(s8);
        }
        const e10 = i8.element.classList;
        this.it.forEach((t6) => {
          t6 in s8 || (e10.remove(t6), this.it.delete(t6));
        });
        for (const t6 in s8) {
          const i9 = !!s8[t6];
          i9 === this.it.has(t6) || (null === (o10 = this.nt) || void 0 === o10 ? void 0 : o10.has(t6)) || (i9 ? (e10.add(t6), this.it.add(t6)) : (e10.remove(t6), this.it.delete(t6)));
        }
        return T3;
      }
    });
  }
});

// node_modules/lit/directives/class-map.js
var init_class_map2 = __esm({
  "node_modules/lit/directives/class-map.js"() {
    init_class_map();
  }
});

// node_modules/@motionone/utils/dist/array.es.js
function addUniqueItem(array, item) {
  array.indexOf(item) === -1 && array.push(item);
}
var init_array_es = __esm({
  "node_modules/@motionone/utils/dist/array.es.js"() {
  }
});

// node_modules/@motionone/utils/dist/clamp.es.js
var clamp;
var init_clamp_es = __esm({
  "node_modules/@motionone/utils/dist/clamp.es.js"() {
    clamp = (min, max, v7) => Math.min(Math.max(v7, min), max);
  }
});

// node_modules/@motionone/utils/dist/defaults.es.js
var defaults;
var init_defaults_es = __esm({
  "node_modules/@motionone/utils/dist/defaults.es.js"() {
    defaults = {
      duration: 0.3,
      delay: 0,
      endDelay: 0,
      repeat: 0,
      easing: "ease"
    };
  }
});

// node_modules/@motionone/utils/dist/is-number.es.js
var isNumber;
var init_is_number_es = __esm({
  "node_modules/@motionone/utils/dist/is-number.es.js"() {
    isNumber = (value) => typeof value === "number";
  }
});

// node_modules/@motionone/utils/dist/is-easing-list.es.js
var isEasingList;
var init_is_easing_list_es = __esm({
  "node_modules/@motionone/utils/dist/is-easing-list.es.js"() {
    init_is_number_es();
    isEasingList = (easing) => Array.isArray(easing) && !isNumber(easing[0]);
  }
});

// node_modules/@motionone/utils/dist/wrap.es.js
var wrap;
var init_wrap_es = __esm({
  "node_modules/@motionone/utils/dist/wrap.es.js"() {
    wrap = (min, max, v7) => {
      const rangeSize = max - min;
      return ((v7 - min) % rangeSize + rangeSize) % rangeSize + min;
    };
  }
});

// node_modules/@motionone/utils/dist/easing.es.js
function getEasingForSegment(easing, i8) {
  return isEasingList(easing) ? easing[wrap(0, easing.length, i8)] : easing;
}
var init_easing_es = __esm({
  "node_modules/@motionone/utils/dist/easing.es.js"() {
    init_is_easing_list_es();
    init_wrap_es();
  }
});

// node_modules/@motionone/utils/dist/mix.es.js
var mix;
var init_mix_es = __esm({
  "node_modules/@motionone/utils/dist/mix.es.js"() {
    mix = (min, max, progress2) => -progress2 * min + progress2 * max + min;
  }
});

// node_modules/@motionone/utils/dist/noop.es.js
var noop, noopReturn;
var init_noop_es = __esm({
  "node_modules/@motionone/utils/dist/noop.es.js"() {
    noop = () => {
    };
    noopReturn = (v7) => v7;
  }
});

// node_modules/@motionone/utils/dist/progress.es.js
var progress;
var init_progress_es = __esm({
  "node_modules/@motionone/utils/dist/progress.es.js"() {
    progress = (min, max, value) => max - min === 0 ? 1 : (value - min) / (max - min);
  }
});

// node_modules/@motionone/utils/dist/offset.es.js
function fillOffset(offset, remaining) {
  const min = offset[offset.length - 1];
  for (let i8 = 1; i8 <= remaining; i8++) {
    const offsetProgress = progress(0, remaining, i8);
    offset.push(mix(min, 1, offsetProgress));
  }
}
function defaultOffset(length2) {
  const offset = [0];
  fillOffset(offset, length2 - 1);
  return offset;
}
var init_offset_es = __esm({
  "node_modules/@motionone/utils/dist/offset.es.js"() {
    init_mix_es();
    init_progress_es();
  }
});

// node_modules/@motionone/utils/dist/interpolate.es.js
function interpolate(output, input = defaultOffset(output.length), easing = noopReturn) {
  const length2 = output.length;
  const remainder = length2 - input.length;
  remainder > 0 && fillOffset(input, remainder);
  return (t6) => {
    let i8 = 0;
    for (; i8 < length2 - 2; i8++) {
      if (t6 < input[i8 + 1])
        break;
    }
    let progressInRange = clamp(0, 1, progress(input[i8], input[i8 + 1], t6));
    const segmentEasing = getEasingForSegment(easing, i8);
    progressInRange = segmentEasing(progressInRange);
    return mix(output[i8], output[i8 + 1], progressInRange);
  };
}
var init_interpolate_es = __esm({
  "node_modules/@motionone/utils/dist/interpolate.es.js"() {
    init_mix_es();
    init_noop_es();
    init_offset_es();
    init_progress_es();
    init_easing_es();
    init_clamp_es();
  }
});

// node_modules/@motionone/utils/dist/is-cubic-bezier.es.js
var isCubicBezier;
var init_is_cubic_bezier_es = __esm({
  "node_modules/@motionone/utils/dist/is-cubic-bezier.es.js"() {
    init_is_number_es();
    isCubicBezier = (easing) => Array.isArray(easing) && isNumber(easing[0]);
  }
});

// node_modules/@motionone/utils/dist/is-easing-generator.es.js
var isEasingGenerator;
var init_is_easing_generator_es = __esm({
  "node_modules/@motionone/utils/dist/is-easing-generator.es.js"() {
    isEasingGenerator = (easing) => typeof easing === "object" && Boolean(easing.createAnimation);
  }
});

// node_modules/@motionone/utils/dist/is-function.es.js
var isFunction;
var init_is_function_es = __esm({
  "node_modules/@motionone/utils/dist/is-function.es.js"() {
    isFunction = (value) => typeof value === "function";
  }
});

// node_modules/@motionone/utils/dist/is-string.es.js
var isString;
var init_is_string_es = __esm({
  "node_modules/@motionone/utils/dist/is-string.es.js"() {
    isString = (value) => typeof value === "string";
  }
});

// node_modules/@motionone/utils/dist/time.es.js
var time;
var init_time_es = __esm({
  "node_modules/@motionone/utils/dist/time.es.js"() {
    time = {
      ms: (seconds) => seconds * 1e3,
      s: (milliseconds) => milliseconds / 1e3
    };
  }
});

// node_modules/@motionone/utils/dist/index.es.js
var init_index_es = __esm({
  "node_modules/@motionone/utils/dist/index.es.js"() {
    init_array_es();
    init_clamp_es();
    init_defaults_es();
    init_interpolate_es();
    init_is_cubic_bezier_es();
    init_is_easing_generator_es();
    init_is_easing_list_es();
    init_is_function_es();
    init_is_number_es();
    init_is_string_es();
    init_noop_es();
    init_progress_es();
    init_time_es();
  }
});

// node_modules/@motionone/easing/dist/cubic-bezier.es.js
function binarySubdivide(x5, lowerBound, upperBound, mX1, mX2) {
  let currentX;
  let currentT;
  let i8 = 0;
  do {
    currentT = lowerBound + (upperBound - lowerBound) / 2;
    currentX = calcBezier(currentT, mX1, mX2) - x5;
    if (currentX > 0) {
      upperBound = currentT;
    } else {
      lowerBound = currentT;
    }
  } while (Math.abs(currentX) > subdivisionPrecision && ++i8 < subdivisionMaxIterations);
  return currentT;
}
function cubicBezier(mX1, mY1, mX2, mY2) {
  if (mX1 === mY1 && mX2 === mY2)
    return noopReturn;
  const getTForX = (aX) => binarySubdivide(aX, 0, 1, mX1, mX2);
  return (t6) => t6 === 0 || t6 === 1 ? t6 : calcBezier(getTForX(t6), mY1, mY2);
}
var calcBezier, subdivisionPrecision, subdivisionMaxIterations;
var init_cubic_bezier_es = __esm({
  "node_modules/@motionone/easing/dist/cubic-bezier.es.js"() {
    init_index_es();
    calcBezier = (t6, a1, a22) => (((1 - 3 * a22 + 3 * a1) * t6 + (3 * a22 - 6 * a1)) * t6 + 3 * a1) * t6;
    subdivisionPrecision = 1e-7;
    subdivisionMaxIterations = 12;
  }
});

// node_modules/@motionone/easing/dist/steps.es.js
var steps;
var init_steps_es = __esm({
  "node_modules/@motionone/easing/dist/steps.es.js"() {
    init_index_es();
    steps = (steps2, direction = "end") => (progress2) => {
      progress2 = direction === "end" ? Math.min(progress2, 0.999) : Math.max(progress2, 1e-3);
      const expanded = progress2 * steps2;
      const rounded = direction === "end" ? Math.floor(expanded) : Math.ceil(expanded);
      return clamp(0, 1, rounded / steps2);
    };
  }
});

// node_modules/@motionone/easing/dist/index.es.js
var init_index_es2 = __esm({
  "node_modules/@motionone/easing/dist/index.es.js"() {
    init_cubic_bezier_es();
    init_steps_es();
  }
});

// node_modules/@motionone/animation/dist/utils/easing.es.js
function getEasingFunction(definition) {
  if (isFunction(definition))
    return definition;
  if (isCubicBezier(definition))
    return cubicBezier(...definition);
  const namedEasing = namedEasings[definition];
  if (namedEasing)
    return namedEasing;
  if (definition.startsWith("steps")) {
    const args = functionArgsRegex.exec(definition);
    if (args) {
      const argsArray = args[1].split(",");
      return steps(parseFloat(argsArray[0]), argsArray[1].trim());
    }
  }
  return noopReturn;
}
var namedEasings, functionArgsRegex;
var init_easing_es2 = __esm({
  "node_modules/@motionone/animation/dist/utils/easing.es.js"() {
    init_index_es2();
    init_index_es();
    namedEasings = {
      ease: cubicBezier(0.25, 0.1, 0.25, 1),
      "ease-in": cubicBezier(0.42, 0, 1, 1),
      "ease-in-out": cubicBezier(0.42, 0, 0.58, 1),
      "ease-out": cubicBezier(0, 0, 0.58, 1)
    };
    functionArgsRegex = /\((.*?)\)/;
  }
});

// node_modules/@motionone/animation/dist/Animation.es.js
var Animation;
var init_Animation_es = __esm({
  "node_modules/@motionone/animation/dist/Animation.es.js"() {
    init_index_es();
    init_easing_es2();
    Animation = class {
      constructor(output, keyframes = [0, 1], { easing, duration: initialDuration = defaults.duration, delay = defaults.delay, endDelay = defaults.endDelay, repeat = defaults.repeat, offset, direction = "normal", autoplay = true } = {}) {
        this.startTime = null;
        this.rate = 1;
        this.t = 0;
        this.cancelTimestamp = null;
        this.easing = noopReturn;
        this.duration = 0;
        this.totalDuration = 0;
        this.repeat = 0;
        this.playState = "idle";
        this.finished = new Promise((resolve, reject) => {
          this.resolve = resolve;
          this.reject = reject;
        });
        easing = easing || defaults.easing;
        if (isEasingGenerator(easing)) {
          const custom = easing.createAnimation(keyframes);
          easing = custom.easing;
          keyframes = custom.keyframes || keyframes;
          initialDuration = custom.duration || initialDuration;
        }
        this.repeat = repeat;
        this.easing = isEasingList(easing) ? noopReturn : getEasingFunction(easing);
        this.updateDuration(initialDuration);
        const interpolate$1 = interpolate(keyframes, offset, isEasingList(easing) ? easing.map(getEasingFunction) : noopReturn);
        this.tick = (timestamp) => {
          var _a;
          delay = delay;
          let t6 = 0;
          if (this.pauseTime !== void 0) {
            t6 = this.pauseTime;
          } else {
            t6 = (timestamp - this.startTime) * this.rate;
          }
          this.t = t6;
          t6 /= 1e3;
          t6 = Math.max(t6 - delay, 0);
          if (this.playState === "finished" && this.pauseTime === void 0) {
            t6 = this.totalDuration;
          }
          const progress2 = t6 / this.duration;
          let currentIteration = Math.floor(progress2);
          let iterationProgress = progress2 % 1;
          if (!iterationProgress && progress2 >= 1) {
            iterationProgress = 1;
          }
          iterationProgress === 1 && currentIteration--;
          const iterationIsOdd = currentIteration % 2;
          if (direction === "reverse" || direction === "alternate" && iterationIsOdd || direction === "alternate-reverse" && !iterationIsOdd) {
            iterationProgress = 1 - iterationProgress;
          }
          const p5 = t6 >= this.totalDuration ? 1 : Math.min(iterationProgress, 1);
          const latest = interpolate$1(this.easing(p5));
          output(latest);
          const isAnimationFinished = this.pauseTime === void 0 && (this.playState === "finished" || t6 >= this.totalDuration + endDelay);
          if (isAnimationFinished) {
            this.playState = "finished";
            (_a = this.resolve) === null || _a === void 0 ? void 0 : _a.call(this, latest);
          } else if (this.playState !== "idle") {
            this.frameRequestId = requestAnimationFrame(this.tick);
          }
        };
        if (autoplay)
          this.play();
      }
      play() {
        const now = performance.now();
        this.playState = "running";
        if (this.pauseTime !== void 0) {
          this.startTime = now - this.pauseTime;
        } else if (!this.startTime) {
          this.startTime = now;
        }
        this.cancelTimestamp = this.startTime;
        this.pauseTime = void 0;
        this.frameRequestId = requestAnimationFrame(this.tick);
      }
      pause() {
        this.playState = "paused";
        this.pauseTime = this.t;
      }
      finish() {
        this.playState = "finished";
        this.tick(0);
      }
      stop() {
        var _a;
        this.playState = "idle";
        if (this.frameRequestId !== void 0) {
          cancelAnimationFrame(this.frameRequestId);
        }
        (_a = this.reject) === null || _a === void 0 ? void 0 : _a.call(this, false);
      }
      cancel() {
        this.stop();
        this.tick(this.cancelTimestamp);
      }
      reverse() {
        this.rate *= -1;
      }
      commitStyles() {
      }
      updateDuration(duration) {
        this.duration = duration;
        this.totalDuration = duration * (this.repeat + 1);
      }
      get currentTime() {
        return this.t;
      }
      set currentTime(t6) {
        if (this.pauseTime !== void 0 || this.rate === 0) {
          this.pauseTime = t6;
        } else {
          this.startTime = performance.now() - t6 / this.rate;
        }
      }
      get playbackRate() {
        return this.rate;
      }
      set playbackRate(rate) {
        this.rate = rate;
      }
    };
  }
});

// node_modules/@motionone/animation/dist/index.es.js
var init_index_es3 = __esm({
  "node_modules/@motionone/animation/dist/index.es.js"() {
    init_Animation_es();
  }
});

// node_modules/hey-listen/dist/hey-listen.es.js
var warning, invariant;
var init_hey_listen_es = __esm({
  "node_modules/hey-listen/dist/hey-listen.es.js"() {
    warning = function() {
    };
    invariant = function() {
    };
    if (true) {
      warning = function(check, message) {
        if (!check && typeof console !== "undefined") {
          console.warn(message);
        }
      };
      invariant = function(check, message) {
        if (!check) {
          throw new Error(message);
        }
      };
    }
  }
});

// node_modules/@motionone/types/dist/MotionValue.es.js
var MotionValue;
var init_MotionValue_es = __esm({
  "node_modules/@motionone/types/dist/MotionValue.es.js"() {
    MotionValue = class {
      setAnimation(animation) {
        this.animation = animation;
        animation === null || animation === void 0 ? void 0 : animation.finished.then(() => this.clearAnimation()).catch(() => {
        });
      }
      clearAnimation() {
        this.animation = this.generator = void 0;
      }
    };
  }
});

// node_modules/@motionone/types/dist/index.es.js
var init_index_es4 = __esm({
  "node_modules/@motionone/types/dist/index.es.js"() {
    init_MotionValue_es();
  }
});

// node_modules/@motionone/dom/dist/animate/data.es.js
function getAnimationData(element) {
  if (!data.has(element)) {
    data.set(element, {
      transforms: [],
      values: /* @__PURE__ */ new Map()
    });
  }
  return data.get(element);
}
function getMotionValue(motionValues, name2) {
  if (!motionValues.has(name2)) {
    motionValues.set(name2, new MotionValue());
  }
  return motionValues.get(name2);
}
var data;
var init_data_es = __esm({
  "node_modules/@motionone/dom/dist/animate/data.es.js"() {
    init_index_es4();
    data = /* @__PURE__ */ new WeakMap();
  }
});

// node_modules/@motionone/dom/dist/animate/utils/transforms.es.js
var axes, order, transformAlias, rotation, baseTransformProperties, transformDefinitions, asTransformCssVar, transforms, compareTransformOrder, transformLookup, isTransform, addTransformToElement, buildTransformTemplate, transformListToString;
var init_transforms_es = __esm({
  "node_modules/@motionone/dom/dist/animate/utils/transforms.es.js"() {
    init_index_es();
    init_data_es();
    axes = ["", "X", "Y", "Z"];
    order = ["translate", "scale", "rotate", "skew"];
    transformAlias = {
      x: "translateX",
      y: "translateY",
      z: "translateZ"
    };
    rotation = {
      syntax: "<angle>",
      initialValue: "0deg",
      toDefaultUnit: (v7) => v7 + "deg"
    };
    baseTransformProperties = {
      translate: {
        syntax: "<length-percentage>",
        initialValue: "0px",
        toDefaultUnit: (v7) => v7 + "px"
      },
      rotate: rotation,
      scale: {
        syntax: "<number>",
        initialValue: 1,
        toDefaultUnit: noopReturn
      },
      skew: rotation
    };
    transformDefinitions = /* @__PURE__ */ new Map();
    asTransformCssVar = (name2) => `--motion-${name2}`;
    transforms = ["x", "y", "z"];
    order.forEach((name2) => {
      axes.forEach((axis) => {
        transforms.push(name2 + axis);
        transformDefinitions.set(asTransformCssVar(name2 + axis), baseTransformProperties[name2]);
      });
    });
    compareTransformOrder = (a5, b6) => transforms.indexOf(a5) - transforms.indexOf(b6);
    transformLookup = new Set(transforms);
    isTransform = (name2) => transformLookup.has(name2);
    addTransformToElement = (element, name2) => {
      if (transformAlias[name2])
        name2 = transformAlias[name2];
      const { transforms: transforms2 } = getAnimationData(element);
      addUniqueItem(transforms2, name2);
      element.style.transform = buildTransformTemplate(transforms2);
    };
    buildTransformTemplate = (transforms2) => transforms2.sort(compareTransformOrder).reduce(transformListToString, "").trim();
    transformListToString = (template, name2) => `${template} ${name2}(var(${asTransformCssVar(name2)}))`;
  }
});

// node_modules/@motionone/dom/dist/animate/utils/css-var.es.js
function registerCssVariable(name2) {
  if (registeredProperties.has(name2))
    return;
  registeredProperties.add(name2);
  try {
    const { syntax, initialValue } = transformDefinitions.has(name2) ? transformDefinitions.get(name2) : {};
    CSS.registerProperty({
      name: name2,
      inherits: false,
      syntax,
      initialValue
    });
  } catch (e10) {
  }
}
var isCssVar, registeredProperties;
var init_css_var_es = __esm({
  "node_modules/@motionone/dom/dist/animate/utils/css-var.es.js"() {
    init_transforms_es();
    isCssVar = (name2) => name2.startsWith("--");
    registeredProperties = /* @__PURE__ */ new Set();
  }
});

// node_modules/@motionone/dom/dist/animate/utils/feature-detection.es.js
var testAnimation, featureTests, results, supports;
var init_feature_detection_es = __esm({
  "node_modules/@motionone/dom/dist/animate/utils/feature-detection.es.js"() {
    testAnimation = (keyframes, options) => document.createElement("div").animate(keyframes, options);
    featureTests = {
      cssRegisterProperty: () => typeof CSS !== "undefined" && Object.hasOwnProperty.call(CSS, "registerProperty"),
      waapi: () => Object.hasOwnProperty.call(Element.prototype, "animate"),
      partialKeyframes: () => {
        try {
          testAnimation({ opacity: [1] });
        } catch (e10) {
          return false;
        }
        return true;
      },
      finished: () => Boolean(testAnimation({ opacity: [0, 1] }, { duration: 1e-3 }).finished),
      linearEasing: () => {
        try {
          testAnimation({ opacity: 0 }, { easing: "linear(0, 1)" });
        } catch (e10) {
          return false;
        }
        return true;
      }
    };
    results = {};
    supports = {};
    for (const key in featureTests) {
      supports[key] = () => {
        if (results[key] === void 0)
          results[key] = featureTests[key]();
        return results[key];
      };
    }
  }
});

// node_modules/@motionone/dom/dist/animate/utils/easing.es.js
var resolution, generateLinearEasingPoints, convertEasing, cubicBezierAsString;
var init_easing_es3 = __esm({
  "node_modules/@motionone/dom/dist/animate/utils/easing.es.js"() {
    init_index_es();
    init_feature_detection_es();
    resolution = 0.015;
    generateLinearEasingPoints = (easing, duration) => {
      let points = "";
      const numPoints = Math.round(duration / resolution);
      for (let i8 = 0; i8 < numPoints; i8++) {
        points += easing(progress(0, numPoints - 1, i8)) + ", ";
      }
      return points.substring(0, points.length - 2);
    };
    convertEasing = (easing, duration) => {
      if (isFunction(easing)) {
        return supports.linearEasing() ? `linear(${generateLinearEasingPoints(easing, duration)})` : defaults.easing;
      } else {
        return isCubicBezier(easing) ? cubicBezierAsString(easing) : easing;
      }
    };
    cubicBezierAsString = ([a5, b6, c9, d6]) => `cubic-bezier(${a5}, ${b6}, ${c9}, ${d6})`;
  }
});

// node_modules/@motionone/dom/dist/animate/utils/keyframes.es.js
function hydrateKeyframes(keyframes, readInitialValue) {
  for (let i8 = 0; i8 < keyframes.length; i8++) {
    if (keyframes[i8] === null) {
      keyframes[i8] = i8 ? keyframes[i8 - 1] : readInitialValue();
    }
  }
  return keyframes;
}
var keyframesList;
var init_keyframes_es = __esm({
  "node_modules/@motionone/dom/dist/animate/utils/keyframes.es.js"() {
    keyframesList = (keyframes) => Array.isArray(keyframes) ? keyframes : [keyframes];
  }
});

// node_modules/@motionone/dom/dist/animate/utils/get-style-name.es.js
function getStyleName(key) {
  if (transformAlias[key])
    key = transformAlias[key];
  return isTransform(key) ? asTransformCssVar(key) : key;
}
var init_get_style_name_es = __esm({
  "node_modules/@motionone/dom/dist/animate/utils/get-style-name.es.js"() {
    init_transforms_es();
  }
});

// node_modules/@motionone/dom/dist/animate/style.es.js
var style;
var init_style_es = __esm({
  "node_modules/@motionone/dom/dist/animate/style.es.js"() {
    init_css_var_es();
    init_get_style_name_es();
    init_transforms_es();
    style = {
      get: (element, name2) => {
        name2 = getStyleName(name2);
        let value = isCssVar(name2) ? element.style.getPropertyValue(name2) : getComputedStyle(element)[name2];
        if (!value && value !== 0) {
          const definition = transformDefinitions.get(name2);
          if (definition)
            value = definition.initialValue;
        }
        return value;
      },
      set: (element, name2, value) => {
        name2 = getStyleName(name2);
        if (isCssVar(name2)) {
          element.style.setProperty(name2, value);
        } else {
          element.style[name2] = value;
        }
      }
    };
  }
});

// node_modules/@motionone/dom/dist/animate/utils/stop-animation.es.js
function stopAnimation(animation, needsCommit = true) {
  if (!animation || animation.playState === "finished")
    return;
  try {
    if (animation.stop) {
      animation.stop();
    } else {
      needsCommit && animation.commitStyles();
      animation.cancel();
    }
  } catch (e10) {
  }
}
var init_stop_animation_es = __esm({
  "node_modules/@motionone/dom/dist/animate/utils/stop-animation.es.js"() {
  }
});

// node_modules/@motionone/dom/dist/animate/utils/get-unit.es.js
function getUnitConverter(keyframes, definition) {
  var _a;
  let toUnit = (definition === null || definition === void 0 ? void 0 : definition.toDefaultUnit) || noopReturn;
  const finalKeyframe = keyframes[keyframes.length - 1];
  if (isString(finalKeyframe)) {
    const unit = ((_a = finalKeyframe.match(/(-?[\d.]+)([a-z%]*)/)) === null || _a === void 0 ? void 0 : _a[2]) || "";
    if (unit)
      toUnit = (value) => value + unit;
  }
  return toUnit;
}
var init_get_unit_es = __esm({
  "node_modules/@motionone/dom/dist/animate/utils/get-unit.es.js"() {
    init_index_es();
  }
});

// node_modules/@motionone/dom/dist/animate/animate-style.es.js
function getDevToolsRecord() {
  return window.__MOTION_DEV_TOOLS_RECORD;
}
function animateStyle(element, key, keyframesDefinition, options = {}, AnimationPolyfill) {
  const record = getDevToolsRecord();
  const isRecording = options.record !== false && record;
  let animation;
  let { duration = defaults.duration, delay = defaults.delay, endDelay = defaults.endDelay, repeat = defaults.repeat, easing = defaults.easing, persist = false, direction, offset, allowWebkitAcceleration = false, autoplay = true } = options;
  const data2 = getAnimationData(element);
  const valueIsTransform = isTransform(key);
  let canAnimateNatively = supports.waapi();
  valueIsTransform && addTransformToElement(element, key);
  const name2 = getStyleName(key);
  const motionValue = getMotionValue(data2.values, name2);
  const definition = transformDefinitions.get(name2);
  stopAnimation(motionValue.animation, !(isEasingGenerator(easing) && motionValue.generator) && options.record !== false);
  return () => {
    const readInitialValue = () => {
      var _a, _b;
      return (_b = (_a = style.get(element, name2)) !== null && _a !== void 0 ? _a : definition === null || definition === void 0 ? void 0 : definition.initialValue) !== null && _b !== void 0 ? _b : 0;
    };
    let keyframes = hydrateKeyframes(keyframesList(keyframesDefinition), readInitialValue);
    const toUnit = getUnitConverter(keyframes, definition);
    if (isEasingGenerator(easing)) {
      const custom = easing.createAnimation(keyframes, key !== "opacity", readInitialValue, name2, motionValue);
      easing = custom.easing;
      keyframes = custom.keyframes || keyframes;
      duration = custom.duration || duration;
    }
    if (isCssVar(name2)) {
      if (supports.cssRegisterProperty()) {
        registerCssVariable(name2);
      } else {
        canAnimateNatively = false;
      }
    }
    if (valueIsTransform && !supports.linearEasing() && (isFunction(easing) || isEasingList(easing) && easing.some(isFunction))) {
      canAnimateNatively = false;
    }
    if (canAnimateNatively) {
      if (definition) {
        keyframes = keyframes.map((value) => isNumber(value) ? definition.toDefaultUnit(value) : value);
      }
      if (keyframes.length === 1 && (!supports.partialKeyframes() || isRecording)) {
        keyframes.unshift(readInitialValue());
      }
      const animationOptions = {
        delay: time.ms(delay),
        duration: time.ms(duration),
        endDelay: time.ms(endDelay),
        easing: !isEasingList(easing) ? convertEasing(easing, duration) : void 0,
        direction,
        iterations: repeat + 1,
        fill: "both"
      };
      animation = element.animate({
        [name2]: keyframes,
        offset,
        easing: isEasingList(easing) ? easing.map((thisEasing) => convertEasing(thisEasing, duration)) : void 0
      }, animationOptions);
      if (!animation.finished) {
        animation.finished = new Promise((resolve, reject) => {
          animation.onfinish = resolve;
          animation.oncancel = reject;
        });
      }
      const target = keyframes[keyframes.length - 1];
      animation.finished.then(() => {
        if (persist)
          return;
        style.set(element, name2, target);
        animation.cancel();
      }).catch(noop);
      if (!allowWebkitAcceleration)
        animation.playbackRate = 1.000001;
    } else if (AnimationPolyfill && valueIsTransform) {
      keyframes = keyframes.map((value) => typeof value === "string" ? parseFloat(value) : value);
      if (keyframes.length === 1) {
        keyframes.unshift(parseFloat(readInitialValue()));
      }
      animation = new AnimationPolyfill((latest) => {
        style.set(element, name2, toUnit ? toUnit(latest) : latest);
      }, keyframes, Object.assign(Object.assign({}, options), {
        duration,
        easing
      }));
    } else {
      const target = keyframes[keyframes.length - 1];
      style.set(element, name2, definition && isNumber(target) ? definition.toDefaultUnit(target) : target);
    }
    if (isRecording) {
      record(element, key, keyframes, {
        duration,
        delay,
        easing,
        repeat,
        offset
      }, "motion-one");
    }
    motionValue.setAnimation(animation);
    if (animation && !autoplay)
      animation.pause();
    return animation;
  };
}
var init_animate_style_es = __esm({
  "node_modules/@motionone/dom/dist/animate/animate-style.es.js"() {
    init_data_es();
    init_css_var_es();
    init_index_es();
    init_transforms_es();
    init_easing_es3();
    init_feature_detection_es();
    init_keyframes_es();
    init_style_es();
    init_get_style_name_es();
    init_stop_animation_es();
    init_get_unit_es();
  }
});

// node_modules/@motionone/dom/dist/animate/utils/options.es.js
var getOptions;
var init_options_es = __esm({
  "node_modules/@motionone/dom/dist/animate/utils/options.es.js"() {
    getOptions = (options, key) => (
      /**
       * TODO: Make test for this
       * Always return a new object otherwise delay is overwritten by results of stagger
       * and this results in no stagger
       */
      options[key] ? Object.assign(Object.assign({}, options), options[key]) : Object.assign({}, options)
    );
  }
});

// node_modules/@motionone/dom/dist/utils/resolve-elements.es.js
function resolveElements(elements, selectorCache) {
  var _a;
  if (typeof elements === "string") {
    if (selectorCache) {
      (_a = selectorCache[elements]) !== null && _a !== void 0 ? _a : selectorCache[elements] = document.querySelectorAll(elements);
      elements = selectorCache[elements];
    } else {
      elements = document.querySelectorAll(elements);
    }
  } else if (elements instanceof Element) {
    elements = [elements];
  }
  return Array.from(elements || []);
}
var init_resolve_elements_es = __esm({
  "node_modules/@motionone/dom/dist/utils/resolve-elements.es.js"() {
  }
});

// node_modules/@motionone/dom/dist/animate/utils/controls.es.js
var createAnimation, withControls, getActiveAnimation, controls, selectFinished;
var init_controls_es = __esm({
  "node_modules/@motionone/dom/dist/animate/utils/controls.es.js"() {
    init_index_es();
    init_stop_animation_es();
    createAnimation = (factory) => factory();
    withControls = (animationFactory, options, duration = defaults.duration) => {
      return new Proxy({
        animations: animationFactory.map(createAnimation).filter(Boolean),
        duration,
        options
      }, controls);
    };
    getActiveAnimation = (state2) => state2.animations[0];
    controls = {
      get: (target, key) => {
        const activeAnimation = getActiveAnimation(target);
        switch (key) {
          case "duration":
            return target.duration;
          case "currentTime":
            return time.s((activeAnimation === null || activeAnimation === void 0 ? void 0 : activeAnimation[key]) || 0);
          case "playbackRate":
          case "playState":
            return activeAnimation === null || activeAnimation === void 0 ? void 0 : activeAnimation[key];
          case "finished":
            if (!target.finished) {
              target.finished = Promise.all(target.animations.map(selectFinished)).catch(noop);
            }
            return target.finished;
          case "stop":
            return () => {
              target.animations.forEach((animation) => stopAnimation(animation));
            };
          case "forEachNative":
            return (callback) => {
              target.animations.forEach((animation) => callback(animation, target));
            };
          default:
            return typeof (activeAnimation === null || activeAnimation === void 0 ? void 0 : activeAnimation[key]) === "undefined" ? void 0 : () => target.animations.forEach((animation) => animation[key]());
        }
      },
      set: (target, key, value) => {
        switch (key) {
          case "currentTime":
            value = time.ms(value);
          // Fall-through
          case "playbackRate":
            for (let i8 = 0; i8 < target.animations.length; i8++) {
              target.animations[i8][key] = value;
            }
            return true;
        }
        return false;
      }
    };
    selectFinished = (animation) => animation.finished;
  }
});

// node_modules/@motionone/dom/dist/utils/stagger.es.js
function resolveOption(option, i8, total) {
  return isFunction(option) ? option(i8, total) : option;
}
var init_stagger_es = __esm({
  "node_modules/@motionone/dom/dist/utils/stagger.es.js"() {
    init_index_es();
  }
});

// node_modules/@motionone/dom/dist/animate/create-animate.es.js
function createAnimate(AnimatePolyfill) {
  return function animate3(elements, keyframes, options = {}) {
    elements = resolveElements(elements);
    const numElements = elements.length;
    invariant(Boolean(numElements), "No valid element provided.");
    invariant(Boolean(keyframes), "No keyframes defined.");
    const animationFactories = [];
    for (let i8 = 0; i8 < numElements; i8++) {
      const element = elements[i8];
      for (const key in keyframes) {
        const valueOptions = getOptions(options, key);
        valueOptions.delay = resolveOption(valueOptions.delay, i8, numElements);
        const animation = animateStyle(element, key, keyframes[key], valueOptions, AnimatePolyfill);
        animationFactories.push(animation);
      }
    }
    return withControls(
      animationFactories,
      options,
      /**
       * TODO:
       * If easing is set to spring or glide, duration will be dynamically
       * generated. Ideally we would dynamically generate this from
       * animation.effect.getComputedTiming().duration but this isn't
       * supported in iOS13 or our number polyfill. Perhaps it's possible
       * to Proxy animations returned from animateStyle that has duration
       * as a getter.
       */
      options.duration
    );
  };
}
var init_create_animate_es = __esm({
  "node_modules/@motionone/dom/dist/animate/create-animate.es.js"() {
    init_hey_listen_es();
    init_animate_style_es();
    init_options_es();
    init_resolve_elements_es();
    init_controls_es();
    init_stagger_es();
  }
});

// node_modules/@motionone/dom/dist/animate/index.es.js
var animate;
var init_index_es5 = __esm({
  "node_modules/@motionone/dom/dist/animate/index.es.js"() {
    init_index_es3();
    init_create_animate_es();
    animate = createAnimate(Animation);
  }
});

// node_modules/@motionone/dom/dist/index.es.js
var init_index_es6 = __esm({
  "node_modules/@motionone/dom/dist/index.es.js"() {
    init_index_es5();
    init_controls_es();
  }
});

// node_modules/motion/dist/animate.es.js
function animateProgress(target, options = {}) {
  return withControls([
    () => {
      const animation = new Animation(target, [0, 1], options);
      animation.finished.catch(() => {
      });
      return animation;
    }
  ], options, options.duration);
}
function animate2(target, keyframesOrOptions, options) {
  const factory = isFunction(target) ? animateProgress : animate;
  return factory(target, keyframesOrOptions, options);
}
var init_animate_es = __esm({
  "node_modules/motion/dist/animate.es.js"() {
    init_index_es6();
    init_index_es();
    init_index_es3();
  }
});

// node_modules/motion/dist/main.es.js
var init_main_es = __esm({
  "node_modules/motion/dist/main.es.js"() {
    init_index_es6();
    init_index_es4();
    init_animate_es();
  }
});

// node_modules/lit-html/directives/if-defined.js
var l11;
var init_if_defined = __esm({
  "node_modules/lit-html/directives/if-defined.js"() {
    init_lit_html();
    l11 = (l12) => null != l12 ? l12 : A3;
  }
});

// node_modules/lit/directives/if-defined.js
var init_if_defined2 = __esm({
  "node_modules/lit/directives/if-defined.js"() {
    init_if_defined();
  }
});

// node_modules/qrcode/lib/can-promise.js
var require_can_promise = __commonJS({
  "node_modules/qrcode/lib/can-promise.js"(exports, module) {
    module.exports = function() {
      return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
    };
  }
});

// node_modules/qrcode/lib/core/utils.js
var require_utils2 = __commonJS({
  "node_modules/qrcode/lib/core/utils.js"(exports) {
    var toSJISFunction;
    var CODEWORDS_COUNT = [
      0,
      // Not used
      26,
      44,
      70,
      100,
      134,
      172,
      196,
      242,
      292,
      346,
      404,
      466,
      532,
      581,
      655,
      733,
      815,
      901,
      991,
      1085,
      1156,
      1258,
      1364,
      1474,
      1588,
      1706,
      1828,
      1921,
      2051,
      2185,
      2323,
      2465,
      2611,
      2761,
      2876,
      3034,
      3196,
      3362,
      3532,
      3706
    ];
    exports.getSymbolSize = function getSymbolSize(version3) {
      if (!version3) throw new Error('"version" cannot be null or undefined');
      if (version3 < 1 || version3 > 40) throw new Error('"version" should be in range from 1 to 40');
      return version3 * 4 + 17;
    };
    exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version3) {
      return CODEWORDS_COUNT[version3];
    };
    exports.getBCHDigit = function(data2) {
      let digit = 0;
      while (data2 !== 0) {
        digit++;
        data2 >>>= 1;
      }
      return digit;
    };
    exports.setToSJISFunction = function setToSJISFunction(f6) {
      if (typeof f6 !== "function") {
        throw new Error('"toSJISFunc" is not a valid function.');
      }
      toSJISFunction = f6;
    };
    exports.isKanjiModeEnabled = function() {
      return typeof toSJISFunction !== "undefined";
    };
    exports.toSJIS = function toSJIS(kanji) {
      return toSJISFunction(kanji);
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-level.js
var require_error_correction_level = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
    exports.L = { bit: 1 };
    exports.M = { bit: 0 };
    exports.Q = { bit: 3 };
    exports.H = { bit: 2 };
    function fromString3(string2) {
      if (typeof string2 !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string2.toLowerCase();
      switch (lcStr) {
        case "l":
        case "low":
          return exports.L;
        case "m":
        case "medium":
          return exports.M;
        case "q":
        case "quartile":
          return exports.Q;
        case "h":
        case "high":
          return exports.H;
        default:
          throw new Error("Unknown EC Level: " + string2);
      }
    }
    exports.isValid = function isValid(level) {
      return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
    };
    exports.from = function from3(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString3(value);
      } catch (e10) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/bit-buffer.js
var require_bit_buffer = __commonJS({
  "node_modules/qrcode/lib/core/bit-buffer.js"(exports, module) {
    function BitBuffer() {
      this.buffer = [];
      this.length = 0;
    }
    BitBuffer.prototype = {
      get: function(index) {
        const bufIndex = Math.floor(index / 8);
        return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
      },
      put: function(num2, length2) {
        for (let i8 = 0; i8 < length2; i8++) {
          this.putBit((num2 >>> length2 - i8 - 1 & 1) === 1);
        }
      },
      getLengthInBits: function() {
        return this.length;
      },
      putBit: function(bit) {
        const bufIndex = Math.floor(this.length / 8);
        if (this.buffer.length <= bufIndex) {
          this.buffer.push(0);
        }
        if (bit) {
          this.buffer[bufIndex] |= 128 >>> this.length % 8;
        }
        this.length++;
      }
    };
    module.exports = BitBuffer;
  }
});

// node_modules/qrcode/lib/core/bit-matrix.js
var require_bit_matrix = __commonJS({
  "node_modules/qrcode/lib/core/bit-matrix.js"(exports, module) {
    function BitMatrix(size2) {
      if (!size2 || size2 < 1) {
        throw new Error("BitMatrix size must be defined and greater than 0");
      }
      this.size = size2;
      this.data = new Uint8Array(size2 * size2);
      this.reservedBit = new Uint8Array(size2 * size2);
    }
    BitMatrix.prototype.set = function(row, col, value, reserved) {
      const index = row * this.size + col;
      this.data[index] = value;
      if (reserved) this.reservedBit[index] = true;
    };
    BitMatrix.prototype.get = function(row, col) {
      return this.data[row * this.size + col];
    };
    BitMatrix.prototype.xor = function(row, col, value) {
      this.data[row * this.size + col] ^= value;
    };
    BitMatrix.prototype.isReserved = function(row, col) {
      return this.reservedBit[row * this.size + col];
    };
    module.exports = BitMatrix;
  }
});

// node_modules/qrcode/lib/core/alignment-pattern.js
var require_alignment_pattern = __commonJS({
  "node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
    var getSymbolSize = require_utils2().getSymbolSize;
    exports.getRowColCoords = function getRowColCoords(version3) {
      if (version3 === 1) return [];
      const posCount = Math.floor(version3 / 7) + 2;
      const size2 = getSymbolSize(version3);
      const intervals = size2 === 145 ? 26 : Math.ceil((size2 - 13) / (2 * posCount - 2)) * 2;
      const positions = [size2 - 7];
      for (let i8 = 1; i8 < posCount - 1; i8++) {
        positions[i8] = positions[i8 - 1] - intervals;
      }
      positions.push(6);
      return positions.reverse();
    };
    exports.getPositions = function getPositions(version3) {
      const coords = [];
      const pos = exports.getRowColCoords(version3);
      const posLength = pos.length;
      for (let i8 = 0; i8 < posLength; i8++) {
        for (let j3 = 0; j3 < posLength; j3++) {
          if (i8 === 0 && j3 === 0 || // top-left
          i8 === 0 && j3 === posLength - 1 || // bottom-left
          i8 === posLength - 1 && j3 === 0) {
            continue;
          }
          coords.push([pos[i8], pos[j3]]);
        }
      }
      return coords;
    };
  }
});

// node_modules/qrcode/lib/core/finder-pattern.js
var require_finder_pattern = __commonJS({
  "node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
    var getSymbolSize = require_utils2().getSymbolSize;
    var FINDER_PATTERN_SIZE = 7;
    exports.getPositions = function getPositions(version3) {
      const size2 = getSymbolSize(version3);
      return [
        // top-left
        [0, 0],
        // top-right
        [size2 - FINDER_PATTERN_SIZE, 0],
        // bottom-left
        [0, size2 - FINDER_PATTERN_SIZE]
      ];
    };
  }
});

// node_modules/qrcode/lib/core/mask-pattern.js
var require_mask_pattern = __commonJS({
  "node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
    exports.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    var PenaltyScores = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    exports.isValid = function isValid(mask) {
      return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
    };
    exports.from = function from3(value) {
      return exports.isValid(value) ? parseInt(value, 10) : void 0;
    };
    exports.getPenaltyN1 = function getPenaltyN1(data2) {
      const size2 = data2.size;
      let points = 0;
      let sameCountCol = 0;
      let sameCountRow = 0;
      let lastCol = null;
      let lastRow = null;
      for (let row = 0; row < size2; row++) {
        sameCountCol = sameCountRow = 0;
        lastCol = lastRow = null;
        for (let col = 0; col < size2; col++) {
          let module2 = data2.get(row, col);
          if (module2 === lastCol) {
            sameCountCol++;
          } else {
            if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
            lastCol = module2;
            sameCountCol = 1;
          }
          module2 = data2.get(col, row);
          if (module2 === lastRow) {
            sameCountRow++;
          } else {
            if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
            lastRow = module2;
            sameCountRow = 1;
          }
        }
        if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
        if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
      }
      return points;
    };
    exports.getPenaltyN2 = function getPenaltyN2(data2) {
      const size2 = data2.size;
      let points = 0;
      for (let row = 0; row < size2 - 1; row++) {
        for (let col = 0; col < size2 - 1; col++) {
          const last = data2.get(row, col) + data2.get(row, col + 1) + data2.get(row + 1, col) + data2.get(row + 1, col + 1);
          if (last === 4 || last === 0) points++;
        }
      }
      return points * PenaltyScores.N2;
    };
    exports.getPenaltyN3 = function getPenaltyN3(data2) {
      const size2 = data2.size;
      let points = 0;
      let bitsCol = 0;
      let bitsRow = 0;
      for (let row = 0; row < size2; row++) {
        bitsCol = bitsRow = 0;
        for (let col = 0; col < size2; col++) {
          bitsCol = bitsCol << 1 & 2047 | data2.get(row, col);
          if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
          bitsRow = bitsRow << 1 & 2047 | data2.get(col, row);
          if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
        }
      }
      return points * PenaltyScores.N3;
    };
    exports.getPenaltyN4 = function getPenaltyN4(data2) {
      let darkCount = 0;
      const modulesCount = data2.data.length;
      for (let i8 = 0; i8 < modulesCount; i8++) darkCount += data2.data[i8];
      const k7 = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
      return k7 * PenaltyScores.N4;
    };
    function getMaskAt(maskPattern, i8, j3) {
      switch (maskPattern) {
        case exports.Patterns.PATTERN000:
          return (i8 + j3) % 2 === 0;
        case exports.Patterns.PATTERN001:
          return i8 % 2 === 0;
        case exports.Patterns.PATTERN010:
          return j3 % 3 === 0;
        case exports.Patterns.PATTERN011:
          return (i8 + j3) % 3 === 0;
        case exports.Patterns.PATTERN100:
          return (Math.floor(i8 / 2) + Math.floor(j3 / 3)) % 2 === 0;
        case exports.Patterns.PATTERN101:
          return i8 * j3 % 2 + i8 * j3 % 3 === 0;
        case exports.Patterns.PATTERN110:
          return (i8 * j3 % 2 + i8 * j3 % 3) % 2 === 0;
        case exports.Patterns.PATTERN111:
          return (i8 * j3 % 3 + (i8 + j3) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + maskPattern);
      }
    }
    exports.applyMask = function applyMask(pattern, data2) {
      const size2 = data2.size;
      for (let col = 0; col < size2; col++) {
        for (let row = 0; row < size2; row++) {
          if (data2.isReserved(row, col)) continue;
          data2.xor(row, col, getMaskAt(pattern, row, col));
        }
      }
    };
    exports.getBestMask = function getBestMask(data2, setupFormatFunc) {
      const numPatterns = Object.keys(exports.Patterns).length;
      let bestPattern = 0;
      let lowerPenalty = Infinity;
      for (let p5 = 0; p5 < numPatterns; p5++) {
        setupFormatFunc(p5);
        exports.applyMask(p5, data2);
        const penalty = exports.getPenaltyN1(data2) + exports.getPenaltyN2(data2) + exports.getPenaltyN3(data2) + exports.getPenaltyN4(data2);
        exports.applyMask(p5, data2);
        if (penalty < lowerPenalty) {
          lowerPenalty = penalty;
          bestPattern = p5;
        }
      }
      return bestPattern;
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-code.js
var require_error_correction_code = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
    var ECLevel = require_error_correction_level();
    var EC_BLOCKS_TABLE = [
      // L  M  Q  H
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      1,
      2,
      2,
      4,
      1,
      2,
      4,
      4,
      2,
      4,
      4,
      4,
      2,
      4,
      6,
      5,
      2,
      4,
      6,
      6,
      2,
      5,
      8,
      8,
      4,
      5,
      8,
      8,
      4,
      5,
      8,
      11,
      4,
      8,
      10,
      11,
      4,
      9,
      12,
      16,
      4,
      9,
      16,
      16,
      6,
      10,
      12,
      18,
      6,
      10,
      17,
      16,
      6,
      11,
      16,
      19,
      6,
      13,
      18,
      21,
      7,
      14,
      21,
      25,
      8,
      16,
      20,
      25,
      8,
      17,
      23,
      25,
      9,
      17,
      23,
      34,
      9,
      18,
      25,
      30,
      10,
      20,
      27,
      32,
      12,
      21,
      29,
      35,
      12,
      23,
      34,
      37,
      12,
      25,
      34,
      40,
      13,
      26,
      35,
      42,
      14,
      28,
      38,
      45,
      15,
      29,
      40,
      48,
      16,
      31,
      43,
      51,
      17,
      33,
      45,
      54,
      18,
      35,
      48,
      57,
      19,
      37,
      51,
      60,
      19,
      38,
      53,
      63,
      20,
      40,
      56,
      66,
      21,
      43,
      59,
      70,
      22,
      45,
      62,
      74,
      24,
      47,
      65,
      77,
      25,
      49,
      68,
      81
    ];
    var EC_CODEWORDS_TABLE = [
      // L  M  Q  H
      7,
      10,
      13,
      17,
      10,
      16,
      22,
      28,
      15,
      26,
      36,
      44,
      20,
      36,
      52,
      64,
      26,
      48,
      72,
      88,
      36,
      64,
      96,
      112,
      40,
      72,
      108,
      130,
      48,
      88,
      132,
      156,
      60,
      110,
      160,
      192,
      72,
      130,
      192,
      224,
      80,
      150,
      224,
      264,
      96,
      176,
      260,
      308,
      104,
      198,
      288,
      352,
      120,
      216,
      320,
      384,
      132,
      240,
      360,
      432,
      144,
      280,
      408,
      480,
      168,
      308,
      448,
      532,
      180,
      338,
      504,
      588,
      196,
      364,
      546,
      650,
      224,
      416,
      600,
      700,
      224,
      442,
      644,
      750,
      252,
      476,
      690,
      816,
      270,
      504,
      750,
      900,
      300,
      560,
      810,
      960,
      312,
      588,
      870,
      1050,
      336,
      644,
      952,
      1110,
      360,
      700,
      1020,
      1200,
      390,
      728,
      1050,
      1260,
      420,
      784,
      1140,
      1350,
      450,
      812,
      1200,
      1440,
      480,
      868,
      1290,
      1530,
      510,
      924,
      1350,
      1620,
      540,
      980,
      1440,
      1710,
      570,
      1036,
      1530,
      1800,
      570,
      1064,
      1590,
      1890,
      600,
      1120,
      1680,
      1980,
      630,
      1204,
      1770,
      2100,
      660,
      1260,
      1860,
      2220,
      720,
      1316,
      1950,
      2310,
      750,
      1372,
      2040,
      2430
    ];
    exports.getBlocksCount = function getBlocksCount(version3, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_BLOCKS_TABLE[(version3 - 1) * 4 + 0];
        case ECLevel.M:
          return EC_BLOCKS_TABLE[(version3 - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_BLOCKS_TABLE[(version3 - 1) * 4 + 2];
        case ECLevel.H:
          return EC_BLOCKS_TABLE[(version3 - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    exports.getTotalCodewordsCount = function getTotalCodewordsCount(version3, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_CODEWORDS_TABLE[(version3 - 1) * 4 + 0];
        case ECLevel.M:
          return EC_CODEWORDS_TABLE[(version3 - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_CODEWORDS_TABLE[(version3 - 1) * 4 + 2];
        case ECLevel.H:
          return EC_CODEWORDS_TABLE[(version3 - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
  }
});

// node_modules/qrcode/lib/core/galois-field.js
var require_galois_field = __commonJS({
  "node_modules/qrcode/lib/core/galois-field.js"(exports) {
    var EXP_TABLE = new Uint8Array(512);
    var LOG_TABLE = new Uint8Array(256);
    (function initTables() {
      let x5 = 1;
      for (let i8 = 0; i8 < 255; i8++) {
        EXP_TABLE[i8] = x5;
        LOG_TABLE[x5] = i8;
        x5 <<= 1;
        if (x5 & 256) {
          x5 ^= 285;
        }
      }
      for (let i8 = 255; i8 < 512; i8++) {
        EXP_TABLE[i8] = EXP_TABLE[i8 - 255];
      }
    })();
    exports.log = function log(n11) {
      if (n11 < 1) throw new Error("log(" + n11 + ")");
      return LOG_TABLE[n11];
    };
    exports.exp = function exp(n11) {
      return EXP_TABLE[n11];
    };
    exports.mul = function mul(x5, y7) {
      if (x5 === 0 || y7 === 0) return 0;
      return EXP_TABLE[LOG_TABLE[x5] + LOG_TABLE[y7]];
    };
  }
});

// node_modules/qrcode/lib/core/polynomial.js
var require_polynomial = __commonJS({
  "node_modules/qrcode/lib/core/polynomial.js"(exports) {
    var GF = require_galois_field();
    exports.mul = function mul(p1, p22) {
      const coeff = new Uint8Array(p1.length + p22.length - 1);
      for (let i8 = 0; i8 < p1.length; i8++) {
        for (let j3 = 0; j3 < p22.length; j3++) {
          coeff[i8 + j3] ^= GF.mul(p1[i8], p22[j3]);
        }
      }
      return coeff;
    };
    exports.mod = function mod2(divident, divisor) {
      let result = new Uint8Array(divident);
      while (result.length - divisor.length >= 0) {
        const coeff = result[0];
        for (let i8 = 0; i8 < divisor.length; i8++) {
          result[i8] ^= GF.mul(divisor[i8], coeff);
        }
        let offset = 0;
        while (offset < result.length && result[offset] === 0) offset++;
        result = result.slice(offset);
      }
      return result;
    };
    exports.generateECPolynomial = function generateECPolynomial(degree) {
      let poly = new Uint8Array([1]);
      for (let i8 = 0; i8 < degree; i8++) {
        poly = exports.mul(poly, new Uint8Array([1, GF.exp(i8)]));
      }
      return poly;
    };
  }
});

// node_modules/qrcode/lib/core/reed-solomon-encoder.js
var require_reed_solomon_encoder = __commonJS({
  "node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module) {
    var Polynomial = require_polynomial();
    function ReedSolomonEncoder(degree) {
      this.genPoly = void 0;
      this.degree = degree;
      if (this.degree) this.initialize(this.degree);
    }
    ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
      this.degree = degree;
      this.genPoly = Polynomial.generateECPolynomial(this.degree);
    };
    ReedSolomonEncoder.prototype.encode = function encode5(data2) {
      if (!this.genPoly) {
        throw new Error("Encoder not initialized");
      }
      const paddedData = new Uint8Array(data2.length + this.degree);
      paddedData.set(data2);
      const remainder = Polynomial.mod(paddedData, this.genPoly);
      const start = this.degree - remainder.length;
      if (start > 0) {
        const buff = new Uint8Array(this.degree);
        buff.set(remainder, start);
        return buff;
      }
      return remainder;
    };
    module.exports = ReedSolomonEncoder;
  }
});

// node_modules/qrcode/lib/core/version-check.js
var require_version_check = __commonJS({
  "node_modules/qrcode/lib/core/version-check.js"(exports) {
    exports.isValid = function isValid(version3) {
      return !isNaN(version3) && version3 >= 1 && version3 <= 40;
    };
  }
});

// node_modules/qrcode/lib/core/regex.js
var require_regex = __commonJS({
  "node_modules/qrcode/lib/core/regex.js"(exports) {
    var numeric = "[0-9]+";
    var alphanumeric = "[A-Z $%*+\\-./:]+";
    var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    kanji = kanji.replace(/u/g, "\\u");
    var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
    exports.KANJI = new RegExp(kanji, "g");
    exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    exports.BYTE = new RegExp(byte, "g");
    exports.NUMERIC = new RegExp(numeric, "g");
    exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
    var TEST_KANJI = new RegExp("^" + kanji + "$");
    var TEST_NUMERIC = new RegExp("^" + numeric + "$");
    var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    exports.testKanji = function testKanji(str) {
      return TEST_KANJI.test(str);
    };
    exports.testNumeric = function testNumeric(str) {
      return TEST_NUMERIC.test(str);
    };
    exports.testAlphanumeric = function testAlphanumeric(str) {
      return TEST_ALPHANUMERIC.test(str);
    };
  }
});

// node_modules/qrcode/lib/core/mode.js
var require_mode = __commonJS({
  "node_modules/qrcode/lib/core/mode.js"(exports) {
    var VersionCheck = require_version_check();
    var Regex = require_regex();
    exports.NUMERIC = {
      id: "Numeric",
      bit: 1 << 0,
      ccBits: [10, 12, 14]
    };
    exports.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 1 << 1,
      ccBits: [9, 11, 13]
    };
    exports.BYTE = {
      id: "Byte",
      bit: 1 << 2,
      ccBits: [8, 16, 16]
    };
    exports.KANJI = {
      id: "Kanji",
      bit: 1 << 3,
      ccBits: [8, 10, 12]
    };
    exports.MIXED = {
      bit: -1
    };
    exports.getCharCountIndicator = function getCharCountIndicator(mode, version3) {
      if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
      if (!VersionCheck.isValid(version3)) {
        throw new Error("Invalid version: " + version3);
      }
      if (version3 >= 1 && version3 < 10) return mode.ccBits[0];
      else if (version3 < 27) return mode.ccBits[1];
      return mode.ccBits[2];
    };
    exports.getBestModeForData = function getBestModeForData(dataStr) {
      if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
      else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
      else if (Regex.testKanji(dataStr)) return exports.KANJI;
      else return exports.BYTE;
    };
    exports.toString = function toString3(mode) {
      if (mode && mode.id) return mode.id;
      throw new Error("Invalid mode");
    };
    exports.isValid = function isValid(mode) {
      return mode && mode.bit && mode.ccBits;
    };
    function fromString3(string2) {
      if (typeof string2 !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string2.toLowerCase();
      switch (lcStr) {
        case "numeric":
          return exports.NUMERIC;
        case "alphanumeric":
          return exports.ALPHANUMERIC;
        case "kanji":
          return exports.KANJI;
        case "byte":
          return exports.BYTE;
        default:
          throw new Error("Unknown mode: " + string2);
      }
    }
    exports.from = function from3(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString3(value);
      } catch (e10) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/version.js
var require_version = __commonJS({
  "node_modules/qrcode/lib/core/version.js"(exports) {
    var Utils = require_utils2();
    var ECCode = require_error_correction_code();
    var ECLevel = require_error_correction_level();
    var Mode = require_mode();
    var VersionCheck = require_version_check();
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var G18_BCH = Utils.getBCHDigit(G18);
    function getBestVersionForDataLength(mode, length2, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        if (length2 <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    function getReservedBitsCount(mode, version3) {
      return Mode.getCharCountIndicator(mode, version3) + 4;
    }
    function getTotalBitsFromDataArray(segments, version3) {
      let totalBits = 0;
      segments.forEach(function(data2) {
        const reservedBits = getReservedBitsCount(data2.mode, version3);
        totalBits += reservedBits + data2.getBitsLength();
      });
      return totalBits;
    }
    function getBestVersionForMixedData(segments, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        const length2 = getTotalBitsFromDataArray(segments, currentVersion);
        if (length2 <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    exports.from = function from3(value, defaultValue) {
      if (VersionCheck.isValid(value)) {
        return parseInt(value, 10);
      }
      return defaultValue;
    };
    exports.getCapacity = function getCapacity(version3, errorCorrectionLevel, mode) {
      if (!VersionCheck.isValid(version3)) {
        throw new Error("Invalid QR Code version");
      }
      if (typeof mode === "undefined") mode = Mode.BYTE;
      const totalCodewords = Utils.getSymbolTotalCodewords(version3);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version3, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (mode === Mode.MIXED) return dataTotalCodewordsBits;
      const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version3);
      switch (mode) {
        case Mode.NUMERIC:
          return Math.floor(usableBits / 10 * 3);
        case Mode.ALPHANUMERIC:
          return Math.floor(usableBits / 11 * 2);
        case Mode.KANJI:
          return Math.floor(usableBits / 13);
        case Mode.BYTE:
        default:
          return Math.floor(usableBits / 8);
      }
    };
    exports.getBestVersionForData = function getBestVersionForData(data2, errorCorrectionLevel) {
      let seg;
      const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
      if (Array.isArray(data2)) {
        if (data2.length > 1) {
          return getBestVersionForMixedData(data2, ecl);
        }
        if (data2.length === 0) {
          return 1;
        }
        seg = data2[0];
      } else {
        seg = data2;
      }
      return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
    };
    exports.getEncodedBits = function getEncodedBits(version3) {
      if (!VersionCheck.isValid(version3) || version3 < 7) {
        throw new Error("Invalid QR Code version");
      }
      let d6 = version3 << 12;
      while (Utils.getBCHDigit(d6) - G18_BCH >= 0) {
        d6 ^= G18 << Utils.getBCHDigit(d6) - G18_BCH;
      }
      return version3 << 12 | d6;
    };
  }
});

// node_modules/qrcode/lib/core/format-info.js
var require_format_info = __commonJS({
  "node_modules/qrcode/lib/core/format-info.js"(exports) {
    var Utils = require_utils2();
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var G15_BCH = Utils.getBCHDigit(G15);
    exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
      const data2 = errorCorrectionLevel.bit << 3 | mask;
      let d6 = data2 << 10;
      while (Utils.getBCHDigit(d6) - G15_BCH >= 0) {
        d6 ^= G15 << Utils.getBCHDigit(d6) - G15_BCH;
      }
      return (data2 << 10 | d6) ^ G15_MASK;
    };
  }
});

// node_modules/qrcode/lib/core/numeric-data.js
var require_numeric_data = __commonJS({
  "node_modules/qrcode/lib/core/numeric-data.js"(exports, module) {
    var Mode = require_mode();
    function NumericData(data2) {
      this.mode = Mode.NUMERIC;
      this.data = data2.toString();
    }
    NumericData.getBitsLength = function getBitsLength(length2) {
      return 10 * Math.floor(length2 / 3) + (length2 % 3 ? length2 % 3 * 3 + 1 : 0);
    };
    NumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    NumericData.prototype.getBitsLength = function getBitsLength() {
      return NumericData.getBitsLength(this.data.length);
    };
    NumericData.prototype.write = function write(bitBuffer) {
      let i8, group, value;
      for (i8 = 0; i8 + 3 <= this.data.length; i8 += 3) {
        group = this.data.substr(i8, 3);
        value = parseInt(group, 10);
        bitBuffer.put(value, 10);
      }
      const remainingNum = this.data.length - i8;
      if (remainingNum > 0) {
        group = this.data.substr(i8);
        value = parseInt(group, 10);
        bitBuffer.put(value, remainingNum * 3 + 1);
      }
    };
    module.exports = NumericData;
  }
});

// node_modules/qrcode/lib/core/alphanumeric-data.js
var require_alphanumeric_data = __commonJS({
  "node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module) {
    var Mode = require_mode();
    var ALPHA_NUM_CHARS = [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
      " ",
      "$",
      "%",
      "*",
      "+",
      "-",
      ".",
      "/",
      ":"
    ];
    function AlphanumericData(data2) {
      this.mode = Mode.ALPHANUMERIC;
      this.data = data2;
    }
    AlphanumericData.getBitsLength = function getBitsLength(length2) {
      return 11 * Math.floor(length2 / 2) + 6 * (length2 % 2);
    };
    AlphanumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    AlphanumericData.prototype.getBitsLength = function getBitsLength() {
      return AlphanumericData.getBitsLength(this.data.length);
    };
    AlphanumericData.prototype.write = function write(bitBuffer) {
      let i8;
      for (i8 = 0; i8 + 2 <= this.data.length; i8 += 2) {
        let value = ALPHA_NUM_CHARS.indexOf(this.data[i8]) * 45;
        value += ALPHA_NUM_CHARS.indexOf(this.data[i8 + 1]);
        bitBuffer.put(value, 11);
      }
      if (this.data.length % 2) {
        bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i8]), 6);
      }
    };
    module.exports = AlphanumericData;
  }
});

// node_modules/encode-utf8/index.js
var require_encode_utf8 = __commonJS({
  "node_modules/encode-utf8/index.js"(exports, module) {
    "use strict";
    module.exports = function encodeUtf8(input) {
      var result = [];
      var size2 = input.length;
      for (var index = 0; index < size2; index++) {
        var point = input.charCodeAt(index);
        if (point >= 55296 && point <= 56319 && size2 > index + 1) {
          var second = input.charCodeAt(index + 1);
          if (second >= 56320 && second <= 57343) {
            point = (point - 55296) * 1024 + second - 56320 + 65536;
            index += 1;
          }
        }
        if (point < 128) {
          result.push(point);
          continue;
        }
        if (point < 2048) {
          result.push(point >> 6 | 192);
          result.push(point & 63 | 128);
          continue;
        }
        if (point < 55296 || point >= 57344 && point < 65536) {
          result.push(point >> 12 | 224);
          result.push(point >> 6 & 63 | 128);
          result.push(point & 63 | 128);
          continue;
        }
        if (point >= 65536 && point <= 1114111) {
          result.push(point >> 18 | 240);
          result.push(point >> 12 & 63 | 128);
          result.push(point >> 6 & 63 | 128);
          result.push(point & 63 | 128);
          continue;
        }
        result.push(239, 191, 189);
      }
      return new Uint8Array(result).buffer;
    };
  }
});

// node_modules/qrcode/lib/core/byte-data.js
var require_byte_data = __commonJS({
  "node_modules/qrcode/lib/core/byte-data.js"(exports, module) {
    var encodeUtf8 = require_encode_utf8();
    var Mode = require_mode();
    function ByteData(data2) {
      this.mode = Mode.BYTE;
      if (typeof data2 === "string") {
        data2 = encodeUtf8(data2);
      }
      this.data = new Uint8Array(data2);
    }
    ByteData.getBitsLength = function getBitsLength(length2) {
      return length2 * 8;
    };
    ByteData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    ByteData.prototype.getBitsLength = function getBitsLength() {
      return ByteData.getBitsLength(this.data.length);
    };
    ByteData.prototype.write = function(bitBuffer) {
      for (let i8 = 0, l12 = this.data.length; i8 < l12; i8++) {
        bitBuffer.put(this.data[i8], 8);
      }
    };
    module.exports = ByteData;
  }
});

// node_modules/qrcode/lib/core/kanji-data.js
var require_kanji_data = __commonJS({
  "node_modules/qrcode/lib/core/kanji-data.js"(exports, module) {
    var Mode = require_mode();
    var Utils = require_utils2();
    function KanjiData(data2) {
      this.mode = Mode.KANJI;
      this.data = data2;
    }
    KanjiData.getBitsLength = function getBitsLength(length2) {
      return length2 * 13;
    };
    KanjiData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    KanjiData.prototype.getBitsLength = function getBitsLength() {
      return KanjiData.getBitsLength(this.data.length);
    };
    KanjiData.prototype.write = function(bitBuffer) {
      let i8;
      for (i8 = 0; i8 < this.data.length; i8++) {
        let value = Utils.toSJIS(this.data[i8]);
        if (value >= 33088 && value <= 40956) {
          value -= 33088;
        } else if (value >= 57408 && value <= 60351) {
          value -= 49472;
        } else {
          throw new Error(
            "Invalid SJIS character: " + this.data[i8] + "\nMake sure your charset is UTF-8"
          );
        }
        value = (value >>> 8 & 255) * 192 + (value & 255);
        bitBuffer.put(value, 13);
      }
    };
    module.exports = KanjiData;
  }
});

// node_modules/dijkstrajs/dijkstra.js
var require_dijkstra = __commonJS({
  "node_modules/dijkstrajs/dijkstra.js"(exports, module) {
    "use strict";
    var dijkstra = {
      single_source_shortest_paths: function(graph, s8, d6) {
        var predecessors = {};
        var costs = {};
        costs[s8] = 0;
        var open = dijkstra.PriorityQueue.make();
        open.push(s8, 0);
        var closest, u4, v7, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
        while (!open.empty()) {
          closest = open.pop();
          u4 = closest.value;
          cost_of_s_to_u = closest.cost;
          adjacent_nodes = graph[u4] || {};
          for (v7 in adjacent_nodes) {
            if (adjacent_nodes.hasOwnProperty(v7)) {
              cost_of_e = adjacent_nodes[v7];
              cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
              cost_of_s_to_v = costs[v7];
              first_visit = typeof costs[v7] === "undefined";
              if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                costs[v7] = cost_of_s_to_u_plus_cost_of_e;
                open.push(v7, cost_of_s_to_u_plus_cost_of_e);
                predecessors[v7] = u4;
              }
            }
          }
        }
        if (typeof d6 !== "undefined" && typeof costs[d6] === "undefined") {
          var msg = ["Could not find a path from ", s8, " to ", d6, "."].join("");
          throw new Error(msg);
        }
        return predecessors;
      },
      extract_shortest_path_from_predecessor_list: function(predecessors, d6) {
        var nodes = [];
        var u4 = d6;
        var predecessor;
        while (u4) {
          nodes.push(u4);
          predecessor = predecessors[u4];
          u4 = predecessors[u4];
        }
        nodes.reverse();
        return nodes;
      },
      find_path: function(graph, s8, d6) {
        var predecessors = dijkstra.single_source_shortest_paths(graph, s8, d6);
        return dijkstra.extract_shortest_path_from_predecessor_list(
          predecessors,
          d6
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(opts) {
          var T4 = dijkstra.PriorityQueue, t6 = {}, key;
          opts = opts || {};
          for (key in T4) {
            if (T4.hasOwnProperty(key)) {
              t6[key] = T4[key];
            }
          }
          t6.queue = [];
          t6.sorter = opts.sorter || T4.default_sorter;
          return t6;
        },
        default_sorter: function(a5, b6) {
          return a5.cost - b6.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(value, cost) {
          var item = { value, cost };
          this.queue.push(item);
          this.queue.sort(this.sorter);
        },
        /**
         * Return the highest priority element in the queue.
         */
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    if (typeof module !== "undefined") {
      module.exports = dijkstra;
    }
  }
});

// node_modules/qrcode/lib/core/segments.js
var require_segments = __commonJS({
  "node_modules/qrcode/lib/core/segments.js"(exports) {
    var Mode = require_mode();
    var NumericData = require_numeric_data();
    var AlphanumericData = require_alphanumeric_data();
    var ByteData = require_byte_data();
    var KanjiData = require_kanji_data();
    var Regex = require_regex();
    var Utils = require_utils2();
    var dijkstra = require_dijkstra();
    function getStringByteLength(str) {
      return unescape(encodeURIComponent(str)).length;
    }
    function getSegments(regex, mode, str) {
      const segments = [];
      let result;
      while ((result = regex.exec(str)) !== null) {
        segments.push({
          data: result[0],
          index: result.index,
          mode,
          length: result[0].length
        });
      }
      return segments;
    }
    function getSegmentsFromString(dataStr) {
      const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
      const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
      let byteSegs;
      let kanjiSegs;
      if (Utils.isKanjiModeEnabled()) {
        byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
        kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
      } else {
        byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
        kanjiSegs = [];
      }
      const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
      return segs.sort(function(s1, s22) {
        return s1.index - s22.index;
      }).map(function(obj) {
        return {
          data: obj.data,
          mode: obj.mode,
          length: obj.length
        };
      });
    }
    function getSegmentBitsLength(length2, mode) {
      switch (mode) {
        case Mode.NUMERIC:
          return NumericData.getBitsLength(length2);
        case Mode.ALPHANUMERIC:
          return AlphanumericData.getBitsLength(length2);
        case Mode.KANJI:
          return KanjiData.getBitsLength(length2);
        case Mode.BYTE:
          return ByteData.getBitsLength(length2);
      }
    }
    function mergeSegments(segs) {
      return segs.reduce(function(acc, curr) {
        const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
        if (prevSeg && prevSeg.mode === curr.mode) {
          acc[acc.length - 1].data += curr.data;
          return acc;
        }
        acc.push(curr);
        return acc;
      }, []);
    }
    function buildNodes(segs) {
      const nodes = [];
      for (let i8 = 0; i8 < segs.length; i8++) {
        const seg = segs[i8];
        switch (seg.mode) {
          case Mode.NUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.ALPHANUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.KANJI:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
            break;
          case Mode.BYTE:
            nodes.push([
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
        }
      }
      return nodes;
    }
    function buildGraph(nodes, version3) {
      const table = {};
      const graph = { start: {} };
      let prevNodeIds = ["start"];
      for (let i8 = 0; i8 < nodes.length; i8++) {
        const nodeGroup = nodes[i8];
        const currentNodeIds = [];
        for (let j3 = 0; j3 < nodeGroup.length; j3++) {
          const node = nodeGroup[j3];
          const key = "" + i8 + j3;
          currentNodeIds.push(key);
          table[key] = { node, lastCount: 0 };
          graph[key] = {};
          for (let n11 = 0; n11 < prevNodeIds.length; n11++) {
            const prevNodeId = prevNodeIds[n11];
            if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
              graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
              table[prevNodeId].lastCount += node.length;
            } else {
              if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
              graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version3);
            }
          }
        }
        prevNodeIds = currentNodeIds;
      }
      for (let n11 = 0; n11 < prevNodeIds.length; n11++) {
        graph[prevNodeIds[n11]].end = 0;
      }
      return { map: graph, table };
    }
    function buildSingleSegment(data2, modesHint) {
      let mode;
      const bestMode = Mode.getBestModeForData(data2);
      mode = Mode.from(modesHint, bestMode);
      if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
        throw new Error('"' + data2 + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
      }
      if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
        mode = Mode.BYTE;
      }
      switch (mode) {
        case Mode.NUMERIC:
          return new NumericData(data2);
        case Mode.ALPHANUMERIC:
          return new AlphanumericData(data2);
        case Mode.KANJI:
          return new KanjiData(data2);
        case Mode.BYTE:
          return new ByteData(data2);
      }
    }
    exports.fromArray = function fromArray(array) {
      return array.reduce(function(acc, seg) {
        if (typeof seg === "string") {
          acc.push(buildSingleSegment(seg, null));
        } else if (seg.data) {
          acc.push(buildSingleSegment(seg.data, seg.mode));
        }
        return acc;
      }, []);
    };
    exports.fromString = function fromString3(data2, version3) {
      const segs = getSegmentsFromString(data2, Utils.isKanjiModeEnabled());
      const nodes = buildNodes(segs);
      const graph = buildGraph(nodes, version3);
      const path = dijkstra.find_path(graph.map, "start", "end");
      const optimizedSegs = [];
      for (let i8 = 1; i8 < path.length - 1; i8++) {
        optimizedSegs.push(graph.table[path[i8]].node);
      }
      return exports.fromArray(mergeSegments(optimizedSegs));
    };
    exports.rawSplit = function rawSplit(data2) {
      return exports.fromArray(
        getSegmentsFromString(data2, Utils.isKanjiModeEnabled())
      );
    };
  }
});

// node_modules/qrcode/lib/core/qrcode.js
var require_qrcode = __commonJS({
  "node_modules/qrcode/lib/core/qrcode.js"(exports) {
    var Utils = require_utils2();
    var ECLevel = require_error_correction_level();
    var BitBuffer = require_bit_buffer();
    var BitMatrix = require_bit_matrix();
    var AlignmentPattern = require_alignment_pattern();
    var FinderPattern = require_finder_pattern();
    var MaskPattern = require_mask_pattern();
    var ECCode = require_error_correction_code();
    var ReedSolomonEncoder = require_reed_solomon_encoder();
    var Version = require_version();
    var FormatInfo = require_format_info();
    var Mode = require_mode();
    var Segments = require_segments();
    function setupFinderPattern(matrix, version3) {
      const size2 = matrix.size;
      const pos = FinderPattern.getPositions(version3);
      for (let i8 = 0; i8 < pos.length; i8++) {
        const row = pos[i8][0];
        const col = pos[i8][1];
        for (let r6 = -1; r6 <= 7; r6++) {
          if (row + r6 <= -1 || size2 <= row + r6) continue;
          for (let c9 = -1; c9 <= 7; c9++) {
            if (col + c9 <= -1 || size2 <= col + c9) continue;
            if (r6 >= 0 && r6 <= 6 && (c9 === 0 || c9 === 6) || c9 >= 0 && c9 <= 6 && (r6 === 0 || r6 === 6) || r6 >= 2 && r6 <= 4 && c9 >= 2 && c9 <= 4) {
              matrix.set(row + r6, col + c9, true, true);
            } else {
              matrix.set(row + r6, col + c9, false, true);
            }
          }
        }
      }
    }
    function setupTimingPattern(matrix) {
      const size2 = matrix.size;
      for (let r6 = 8; r6 < size2 - 8; r6++) {
        const value = r6 % 2 === 0;
        matrix.set(r6, 6, value, true);
        matrix.set(6, r6, value, true);
      }
    }
    function setupAlignmentPattern(matrix, version3) {
      const pos = AlignmentPattern.getPositions(version3);
      for (let i8 = 0; i8 < pos.length; i8++) {
        const row = pos[i8][0];
        const col = pos[i8][1];
        for (let r6 = -2; r6 <= 2; r6++) {
          for (let c9 = -2; c9 <= 2; c9++) {
            if (r6 === -2 || r6 === 2 || c9 === -2 || c9 === 2 || r6 === 0 && c9 === 0) {
              matrix.set(row + r6, col + c9, true, true);
            } else {
              matrix.set(row + r6, col + c9, false, true);
            }
          }
        }
      }
    }
    function setupVersionInfo(matrix, version3) {
      const size2 = matrix.size;
      const bits = Version.getEncodedBits(version3);
      let row, col, mod2;
      for (let i8 = 0; i8 < 18; i8++) {
        row = Math.floor(i8 / 3);
        col = i8 % 3 + size2 - 8 - 3;
        mod2 = (bits >> i8 & 1) === 1;
        matrix.set(row, col, mod2, true);
        matrix.set(col, row, mod2, true);
      }
    }
    function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
      const size2 = matrix.size;
      const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
      let i8, mod2;
      for (i8 = 0; i8 < 15; i8++) {
        mod2 = (bits >> i8 & 1) === 1;
        if (i8 < 6) {
          matrix.set(i8, 8, mod2, true);
        } else if (i8 < 8) {
          matrix.set(i8 + 1, 8, mod2, true);
        } else {
          matrix.set(size2 - 15 + i8, 8, mod2, true);
        }
        if (i8 < 8) {
          matrix.set(8, size2 - i8 - 1, mod2, true);
        } else if (i8 < 9) {
          matrix.set(8, 15 - i8 - 1 + 1, mod2, true);
        } else {
          matrix.set(8, 15 - i8 - 1, mod2, true);
        }
      }
      matrix.set(size2 - 8, 8, 1, true);
    }
    function setupData(matrix, data2) {
      const size2 = matrix.size;
      let inc = -1;
      let row = size2 - 1;
      let bitIndex = 7;
      let byteIndex = 0;
      for (let col = size2 - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        while (true) {
          for (let c9 = 0; c9 < 2; c9++) {
            if (!matrix.isReserved(row, col - c9)) {
              let dark = false;
              if (byteIndex < data2.length) {
                dark = (data2[byteIndex] >>> bitIndex & 1) === 1;
              }
              matrix.set(row, col - c9, dark);
              bitIndex--;
              if (bitIndex === -1) {
                byteIndex++;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || size2 <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    }
    function createData(version3, errorCorrectionLevel, segments) {
      const buffer = new BitBuffer();
      segments.forEach(function(data2) {
        buffer.put(data2.mode.bit, 4);
        buffer.put(data2.getLength(), Mode.getCharCountIndicator(data2.mode, version3));
        data2.write(buffer);
      });
      const totalCodewords = Utils.getSymbolTotalCodewords(version3);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version3, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 !== 0) {
        buffer.putBit(0);
      }
      const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
      for (let i8 = 0; i8 < remainingByte; i8++) {
        buffer.put(i8 % 2 ? 17 : 236, 8);
      }
      return createCodewords(buffer, version3, errorCorrectionLevel);
    }
    function createCodewords(bitBuffer, version3, errorCorrectionLevel) {
      const totalCodewords = Utils.getSymbolTotalCodewords(version3);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version3, errorCorrectionLevel);
      const dataTotalCodewords = totalCodewords - ecTotalCodewords;
      const ecTotalBlocks = ECCode.getBlocksCount(version3, errorCorrectionLevel);
      const blocksInGroup2 = totalCodewords % ecTotalBlocks;
      const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
      const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
      const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
      const rs2 = new ReedSolomonEncoder(ecCount);
      let offset = 0;
      const dcData = new Array(ecTotalBlocks);
      const ecData = new Array(ecTotalBlocks);
      let maxDataSize = 0;
      const buffer = new Uint8Array(bitBuffer.buffer);
      for (let b6 = 0; b6 < ecTotalBlocks; b6++) {
        const dataSize = b6 < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
        dcData[b6] = buffer.slice(offset, offset + dataSize);
        ecData[b6] = rs2.encode(dcData[b6]);
        offset += dataSize;
        maxDataSize = Math.max(maxDataSize, dataSize);
      }
      const data2 = new Uint8Array(totalCodewords);
      let index = 0;
      let i8, r6;
      for (i8 = 0; i8 < maxDataSize; i8++) {
        for (r6 = 0; r6 < ecTotalBlocks; r6++) {
          if (i8 < dcData[r6].length) {
            data2[index++] = dcData[r6][i8];
          }
        }
      }
      for (i8 = 0; i8 < ecCount; i8++) {
        for (r6 = 0; r6 < ecTotalBlocks; r6++) {
          data2[index++] = ecData[r6][i8];
        }
      }
      return data2;
    }
    function createSymbol(data2, version3, errorCorrectionLevel, maskPattern) {
      let segments;
      if (Array.isArray(data2)) {
        segments = Segments.fromArray(data2);
      } else if (typeof data2 === "string") {
        let estimatedVersion = version3;
        if (!estimatedVersion) {
          const rawSegments = Segments.rawSplit(data2);
          estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
        }
        segments = Segments.fromString(data2, estimatedVersion || 40);
      } else {
        throw new Error("Invalid data");
      }
      const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
      if (!bestVersion) {
        throw new Error("The amount of data is too big to be stored in a QR Code");
      }
      if (!version3) {
        version3 = bestVersion;
      } else if (version3 < bestVersion) {
        throw new Error(
          "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
        );
      }
      const dataBits = createData(version3, errorCorrectionLevel, segments);
      const moduleCount = Utils.getSymbolSize(version3);
      const modules = new BitMatrix(moduleCount);
      setupFinderPattern(modules, version3);
      setupTimingPattern(modules);
      setupAlignmentPattern(modules, version3);
      setupFormatInfo(modules, errorCorrectionLevel, 0);
      if (version3 >= 7) {
        setupVersionInfo(modules, version3);
      }
      setupData(modules, dataBits);
      if (isNaN(maskPattern)) {
        maskPattern = MaskPattern.getBestMask(
          modules,
          setupFormatInfo.bind(null, modules, errorCorrectionLevel)
        );
      }
      MaskPattern.applyMask(maskPattern, modules);
      setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
      return {
        modules,
        version: version3,
        errorCorrectionLevel,
        maskPattern,
        segments
      };
    }
    exports.create = function create2(data2, options) {
      if (typeof data2 === "undefined" || data2 === "") {
        throw new Error("No input text");
      }
      let errorCorrectionLevel = ECLevel.M;
      let version3;
      let mask;
      if (typeof options !== "undefined") {
        errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
        version3 = Version.from(options.version);
        mask = MaskPattern.from(options.maskPattern);
        if (options.toSJISFunc) {
          Utils.setToSJISFunction(options.toSJISFunc);
        }
      }
      return createSymbol(data2, version3, errorCorrectionLevel, mask);
    };
  }
});

// node_modules/qrcode/lib/renderer/utils.js
var require_utils3 = __commonJS({
  "node_modules/qrcode/lib/renderer/utils.js"(exports) {
    function hex2rgba(hex) {
      if (typeof hex === "number") {
        hex = hex.toString();
      }
      if (typeof hex !== "string") {
        throw new Error("Color should be defined as hex string");
      }
      let hexCode = hex.slice().replace("#", "").split("");
      if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
        throw new Error("Invalid hex color: " + hex);
      }
      if (hexCode.length === 3 || hexCode.length === 4) {
        hexCode = Array.prototype.concat.apply([], hexCode.map(function(c9) {
          return [c9, c9];
        }));
      }
      if (hexCode.length === 6) hexCode.push("F", "F");
      const hexValue = parseInt(hexCode.join(""), 16);
      return {
        r: hexValue >> 24 & 255,
        g: hexValue >> 16 & 255,
        b: hexValue >> 8 & 255,
        a: hexValue & 255,
        hex: "#" + hexCode.slice(0, 6).join("")
      };
    }
    exports.getOptions = function getOptions2(options) {
      if (!options) options = {};
      if (!options.color) options.color = {};
      const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
      const width = options.width && options.width >= 21 ? options.width : void 0;
      const scale = options.scale || 4;
      return {
        width,
        scale: width ? 4 : scale,
        margin,
        color: {
          dark: hex2rgba(options.color.dark || "#000000ff"),
          light: hex2rgba(options.color.light || "#ffffffff")
        },
        type: options.type,
        rendererOpts: options.rendererOpts || {}
      };
    };
    exports.getScale = function getScale(qrSize, opts) {
      return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
    };
    exports.getImageWidth = function getImageWidth(qrSize, opts) {
      const scale = exports.getScale(qrSize, opts);
      return Math.floor((qrSize + opts.margin * 2) * scale);
    };
    exports.qrToImageData = function qrToImageData(imgData, qr4, opts) {
      const size2 = qr4.modules.size;
      const data2 = qr4.modules.data;
      const scale = exports.getScale(size2, opts);
      const symbolSize = Math.floor((size2 + opts.margin * 2) * scale);
      const scaledMargin = opts.margin * scale;
      const palette = [opts.color.light, opts.color.dark];
      for (let i8 = 0; i8 < symbolSize; i8++) {
        for (let j3 = 0; j3 < symbolSize; j3++) {
          let posDst = (i8 * symbolSize + j3) * 4;
          let pxColor = opts.color.light;
          if (i8 >= scaledMargin && j3 >= scaledMargin && i8 < symbolSize - scaledMargin && j3 < symbolSize - scaledMargin) {
            const iSrc = Math.floor((i8 - scaledMargin) / scale);
            const jSrc = Math.floor((j3 - scaledMargin) / scale);
            pxColor = palette[data2[iSrc * size2 + jSrc] ? 1 : 0];
          }
          imgData[posDst++] = pxColor.r;
          imgData[posDst++] = pxColor.g;
          imgData[posDst++] = pxColor.b;
          imgData[posDst] = pxColor.a;
        }
      }
    };
  }
});

// node_modules/qrcode/lib/renderer/canvas.js
var require_canvas = __commonJS({
  "node_modules/qrcode/lib/renderer/canvas.js"(exports) {
    var Utils = require_utils3();
    function clearCanvas(ctx, canvas, size2) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!canvas.style) canvas.style = {};
      canvas.height = size2;
      canvas.width = size2;
      canvas.style.height = size2 + "px";
      canvas.style.width = size2 + "px";
    }
    function getCanvasElement() {
      try {
        return document.createElement("canvas");
      } catch (e10) {
        throw new Error("You need to specify a canvas element");
      }
    }
    exports.render = function render(qrData, canvas, options) {
      let opts = options;
      let canvasEl = canvas;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!canvas) {
        canvasEl = getCanvasElement();
      }
      opts = Utils.getOptions(opts);
      const size2 = Utils.getImageWidth(qrData.modules.size, opts);
      const ctx = canvasEl.getContext("2d");
      const image = ctx.createImageData(size2, size2);
      Utils.qrToImageData(image.data, qrData, opts);
      clearCanvas(ctx, canvasEl, size2);
      ctx.putImageData(image, 0, 0);
      return canvasEl;
    };
    exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
      let opts = options;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!opts) opts = {};
      const canvasEl = exports.render(qrData, canvas, opts);
      const type = opts.type || "image/png";
      const rendererOpts = opts.rendererOpts || {};
      return canvasEl.toDataURL(type, rendererOpts.quality);
    };
  }
});

// node_modules/qrcode/lib/renderer/svg-tag.js
var require_svg_tag = __commonJS({
  "node_modules/qrcode/lib/renderer/svg-tag.js"(exports) {
    var Utils = require_utils3();
    function getColorAttrib(color, attrib) {
      const alpha = color.a / 255;
      const str = attrib + '="' + color.hex + '"';
      return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
    }
    function svgCmd(cmd, x5, y7) {
      let str = cmd + x5;
      if (typeof y7 !== "undefined") str += " " + y7;
      return str;
    }
    function qrToPath(data2, size2, margin) {
      let path = "";
      let moveBy = 0;
      let newRow = false;
      let lineLength = 0;
      for (let i8 = 0; i8 < data2.length; i8++) {
        const col = Math.floor(i8 % size2);
        const row = Math.floor(i8 / size2);
        if (!col && !newRow) newRow = true;
        if (data2[i8]) {
          lineLength++;
          if (!(i8 > 0 && col > 0 && data2[i8 - 1])) {
            path += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
            moveBy = 0;
            newRow = false;
          }
          if (!(col + 1 < size2 && data2[i8 + 1])) {
            path += svgCmd("h", lineLength);
            lineLength = 0;
          }
        } else {
          moveBy++;
        }
      }
      return path;
    }
    exports.render = function render(qrData, options, cb) {
      const opts = Utils.getOptions(options);
      const size2 = qrData.modules.size;
      const data2 = qrData.modules.data;
      const qrcodesize = size2 + opts.margin * 2;
      const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
      const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data2, size2, opts.margin) + '"/>';
      const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
      const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
      const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path + "</svg>\n";
      if (typeof cb === "function") {
        cb(null, svgTag);
      }
      return svgTag;
    };
  }
});

// node_modules/qrcode/lib/browser.js
var require_browser3 = __commonJS({
  "node_modules/qrcode/lib/browser.js"(exports) {
    var canPromise = require_can_promise();
    var QRCode = require_qrcode();
    var CanvasRenderer = require_canvas();
    var SvgRenderer = require_svg_tag();
    function renderCanvas(renderFunc, canvas, text, opts, cb) {
      const args = [].slice.call(arguments, 1);
      const argsNum = args.length;
      const isLastArgCb = typeof args[argsNum - 1] === "function";
      if (!isLastArgCb && !canPromise()) {
        throw new Error("Callback required as last argument");
      }
      if (isLastArgCb) {
        if (argsNum < 2) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 2) {
          cb = text;
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 3) {
          if (canvas.getContext && typeof cb === "undefined") {
            cb = opts;
            opts = void 0;
          } else {
            cb = opts;
            opts = text;
            text = canvas;
            canvas = void 0;
          }
        }
      } else {
        if (argsNum < 1) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 1) {
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 2 && !canvas.getContext) {
          opts = text;
          text = canvas;
          canvas = void 0;
        }
        return new Promise(function(resolve, reject) {
          try {
            const data2 = QRCode.create(text, opts);
            resolve(renderFunc(data2, canvas, opts));
          } catch (e10) {
            reject(e10);
          }
        });
      }
      try {
        const data2 = QRCode.create(text, opts);
        cb(null, renderFunc(data2, canvas, opts));
      } catch (e10) {
        cb(e10);
      }
    }
    exports.create = QRCode.create;
    exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
    exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
    exports.toString = renderCanvas.bind(null, function(data2, _4, opts) {
      return SvgRenderer.render(data2, opts);
    });
  }
});

// node_modules/@walletconnect/modal-ui/dist/index.js
var dist_exports = {};
__export(dist_exports, {
  WcmModal: () => WcmModal,
  WcmQrCode: () => WcmQrCode
});
function themeModeVariables() {
  var _a;
  const themeMode = (_a = ThemeCtrl.state.themeMode) != null ? _a : "dark";
  const themeModePresets = {
    light: {
      foreground: { 1: `rgb(20,20,20)`, 2: `rgb(121,134,134)`, 3: `rgb(158,169,169)` },
      background: { 1: `rgb(255,255,255)`, 2: `rgb(241,243,243)`, 3: `rgb(228,231,231)` },
      overlay: "rgba(0,0,0,0.1)"
    },
    dark: {
      foreground: { 1: `rgb(228,231,231)`, 2: `rgb(148,158,158)`, 3: `rgb(110,119,119)` },
      background: { 1: `rgb(20,20,20)`, 2: `rgb(39,42,42)`, 3: `rgb(59,64,64)` },
      overlay: "rgba(255,255,255,0.1)"
    }
  };
  const themeModeColors = themeModePresets[themeMode];
  return {
    "--wcm-color-fg-1": themeModeColors.foreground[1],
    "--wcm-color-fg-2": themeModeColors.foreground[2],
    "--wcm-color-fg-3": themeModeColors.foreground[3],
    "--wcm-color-bg-1": themeModeColors.background[1],
    "--wcm-color-bg-2": themeModeColors.background[2],
    "--wcm-color-bg-3": themeModeColors.background[3],
    "--wcm-color-overlay": themeModeColors.overlay
  };
}
function themeVariablesPresets() {
  return {
    "--wcm-accent-color": "#3396FF",
    "--wcm-accent-fill-color": "#FFFFFF",
    "--wcm-z-index": "89",
    "--wcm-background-color": "#3396FF",
    "--wcm-background-border-radius": "8px",
    "--wcm-container-border-radius": "30px",
    "--wcm-wallet-icon-border-radius": "15px",
    "--wcm-wallet-icon-large-border-radius": "30px",
    "--wcm-wallet-icon-small-border-radius": "7px",
    "--wcm-input-border-radius": "28px",
    "--wcm-button-border-radius": "10px",
    "--wcm-notification-border-radius": "36px",
    "--wcm-secondary-button-border-radius": "28px",
    "--wcm-icon-button-border-radius": "50%",
    "--wcm-button-hover-highlight-border-radius": "10px",
    "--wcm-text-big-bold-size": "20px",
    "--wcm-text-big-bold-weight": "600",
    "--wcm-text-big-bold-line-height": "24px",
    "--wcm-text-big-bold-letter-spacing": "-0.03em",
    "--wcm-text-big-bold-text-transform": "none",
    "--wcm-text-xsmall-bold-size": "10px",
    "--wcm-text-xsmall-bold-weight": "700",
    "--wcm-text-xsmall-bold-line-height": "12px",
    "--wcm-text-xsmall-bold-letter-spacing": "0.02em",
    "--wcm-text-xsmall-bold-text-transform": "uppercase",
    "--wcm-text-xsmall-regular-size": "12px",
    "--wcm-text-xsmall-regular-weight": "600",
    "--wcm-text-xsmall-regular-line-height": "14px",
    "--wcm-text-xsmall-regular-letter-spacing": "-0.03em",
    "--wcm-text-xsmall-regular-text-transform": "none",
    "--wcm-text-small-thin-size": "14px",
    "--wcm-text-small-thin-weight": "500",
    "--wcm-text-small-thin-line-height": "16px",
    "--wcm-text-small-thin-letter-spacing": "-0.03em",
    "--wcm-text-small-thin-text-transform": "none",
    "--wcm-text-small-regular-size": "14px",
    "--wcm-text-small-regular-weight": "600",
    "--wcm-text-small-regular-line-height": "16px",
    "--wcm-text-small-regular-letter-spacing": "-0.03em",
    "--wcm-text-small-regular-text-transform": "none",
    "--wcm-text-medium-regular-size": "16px",
    "--wcm-text-medium-regular-weight": "600",
    "--wcm-text-medium-regular-line-height": "20px",
    "--wcm-text-medium-regular-letter-spacing": "-0.03em",
    "--wcm-text-medium-regular-text-transform": "none",
    "--wcm-font-family": "-apple-system, system-ui, BlinkMacSystemFont, 'Segoe UI', Roboto, Ubuntu, 'Helvetica Neue', sans-serif",
    "--wcm-font-feature-settings": `'tnum' on, 'lnum' on, 'case' on`,
    "--wcm-success-color": "rgb(38,181,98)",
    "--wcm-error-color": "rgb(242, 90, 103)",
    "--wcm-overlay-background-color": "rgba(0, 0, 0, 0.3)",
    "--wcm-overlay-backdrop-filter": "none"
  };
}
function isAdjecentDots(cy, otherCy, cellSize) {
  if (cy === otherCy) {
    return false;
  }
  const diff = cy - otherCy < 0 ? otherCy - cy : cy - otherCy;
  return diff <= cellSize + CONNECTING_ERROR_MARGIN;
}
function getMatrix(value, errorCorrectionLevel) {
  const arr = Array.prototype.slice.call(
    import_qrcode.default.create(value, { errorCorrectionLevel }).modules.data,
    0
  );
  const sqrt = Math.sqrt(arr.length);
  return arr.reduce(
    (rows, key, index) => (index % sqrt === 0 ? rows.push([key]) : rows[rows.length - 1].push(key)) && rows,
    []
  );
}
var import_qrcode, __defProp$y, __getOwnPropSymbols2, __hasOwnProp3, __propIsEnum2, __defNormalProp2, __spreadValues2, ThemeUtil, styles$t, __defProp$x, __getOwnPropDesc$x, __decorateClass$x, WcmButton, styles$s, __defProp$w, __getOwnPropDesc$w, __decorateClass$w, WcmButtonBig, styles$r, __defProp$v, __getOwnPropDesc$v, __decorateClass$v, WcmInfoFooter, SvgUtil, styles$q, __defProp$u, __getOwnPropDesc$u, __decorateClass$u, WcmModalBackcard, styles$p, __defProp$t, __getOwnPropDesc$t, __decorateClass$t, WcmModalContent, styles$o, __defProp$s, __getOwnPropDesc$s, __decorateClass$s, WcmModalFooter, styles$n, __defProp$r, __getOwnPropDesc$r, __decorateClass$r, WcmModalHeader, UiUtil, styles$m, __defProp$q, __getOwnPropDesc$q, __decorateClass$q, WcmModalRouter, styles$l, __defProp$p, __getOwnPropDesc$p, __decorateClass$p, WcmModalToast, CONNECTING_ERROR_MARGIN, CIRCLE_SIZE_MODIFIER, QRCODE_MATRIX_MARGIN, QrCodeUtil, styles$k, __defProp$o, __getOwnPropDesc$o, __decorateClass$o, WcmQrCode, styles$j, __defProp$n, __getOwnPropDesc$n, __decorateClass$n, WcmSearchInput, styles$i, __defProp$m, __getOwnPropDesc$m, __decorateClass$m, WcmSpinner, styles$h, __defProp$l, __getOwnPropDesc$l, __decorateClass$l, WcmText, styles$g, __defProp$k, __getOwnPropDesc$k, __decorateClass$k, WcmWalletButton, styles$f, __defProp$j, __getOwnPropDesc$j, __decorateClass$j, WcmWalletImage, __defProp$i, __getOwnPropDesc$i, __decorateClass$i, WcmExplorerContext, __defProp$h, __getOwnPropDesc$h, __decorateClass$h, WcmThemeContext, styles$e, __defProp$g, __getOwnPropDesc$g, __decorateClass$g, WcmAndroidWalletSelection, styles$d, __defProp$f, __getOwnPropDesc$f, __decorateClass$f, WcmConnectorWaiting, DataUtil, TemplateUtil, styles$c, __defProp$e, __getOwnPropDesc$e, __decorateClass$e, WcmDesktopWalletSelection, styles$b, __defProp$d, __getOwnPropDesc$d, __decorateClass$d, WcmLegalNotice, styles$a, __defProp$c, __getOwnPropDesc$c, __decorateClass$c, WcmMobileWalletSelection, styles$9, __defProp$b, __getOwnPropDesc$b, __decorateClass$b, WcmModal, styles$8, __defProp$a, __getOwnPropDesc$a, __decorateClass$a, WcmPlatformSelection, styles$7, __defProp$9, __getOwnPropDesc$9, __decorateClass$9, WcmViewAllWalletsButton, styles$6, __defProp$8, __getOwnPropDesc$8, __decorateClass$8, WcmWalletConnectQr, __defProp$7, __getOwnPropDesc$7, __decorateClass$7, WcmConnectWalletView, styles$5, __defProp$6, __getOwnPropDesc$6, __decorateClass$6, WcmDesktopConnectingView, styles$4, __defProp$5, __getOwnPropDesc$5, __decorateClass$5, WcmInstallWalletView, styles$3, __defProp$4, __getOwnPropDesc$4, __decorateClass$4, WcmMobileConnectingView, styles$2, __defProp$3, __getOwnPropDesc$3, __decorateClass$3, WcmMobileQrConnectingView, __defProp$22, __getOwnPropDesc$2, __decorateClass$2, WcmQrcodeView, styles$1, __defProp$12, __getOwnPropDesc$1, __decorateClass$1, PAGE_ENTRIES, WcmWalletExplorerView, styles, __defProp3, __getOwnPropDesc2, __decorateClass, WcmWebConnectingView;
var init_dist2 = __esm({
  "node_modules/@walletconnect/modal-ui/dist/index.js"() {
    init_lit();
    init_decorators();
    init_class_map2();
    init_dist();
    init_lit_html();
    init_main_es();
    init_if_defined2();
    import_qrcode = __toESM(require_browser3(), 1);
    __defProp$y = Object.defineProperty;
    __getOwnPropSymbols2 = Object.getOwnPropertySymbols;
    __hasOwnProp3 = Object.prototype.hasOwnProperty;
    __propIsEnum2 = Object.prototype.propertyIsEnumerable;
    __defNormalProp2 = (obj, key, value) => key in obj ? __defProp$y(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
    __spreadValues2 = (a5, b6) => {
      for (var prop in b6 || (b6 = {}))
        if (__hasOwnProp3.call(b6, prop))
          __defNormalProp2(a5, prop, b6[prop]);
      if (__getOwnPropSymbols2)
        for (var prop of __getOwnPropSymbols2(b6)) {
          if (__propIsEnum2.call(b6, prop))
            __defNormalProp2(a5, prop, b6[prop]);
        }
      return a5;
    };
    ThemeUtil = {
      getPreset(key) {
        return themeVariablesPresets()[key];
      },
      setTheme() {
        const root = document.querySelector(":root");
        const { themeVariables } = ThemeCtrl.state;
        if (root) {
          const variables = __spreadValues2(__spreadValues2(__spreadValues2({}, themeModeVariables()), themeVariablesPresets()), themeVariables);
          Object.entries(variables).forEach(([key, val]) => root.style.setProperty(key, val));
        }
      },
      globalCss: i4`*,::after,::before{margin:0;padding:0;box-sizing:border-box;font-style:normal;text-rendering:optimizeSpeed;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;-webkit-tap-highlight-color:transparent;backface-visibility:hidden}button{cursor:pointer;display:flex;justify-content:center;align-items:center;position:relative;border:none;background-color:transparent;transition:all .2s ease}@media (hover:hover) and (pointer:fine){button:active{transition:all .1s ease;transform:scale(.93)}}button::after{content:'';position:absolute;top:0;bottom:0;left:0;right:0;transition:background-color,.2s ease}button:disabled{cursor:not-allowed}button svg,button wcm-text{position:relative;z-index:1}input{border:none;outline:0;appearance:none}img{display:block}::selection{color:var(--wcm-accent-fill-color);background:var(--wcm-accent-color)}`
    };
    styles$t = i4`button{border-radius:var(--wcm-secondary-button-border-radius);height:28px;padding:0 10px;background-color:var(--wcm-accent-color)}button path{fill:var(--wcm-accent-fill-color)}button::after{border-radius:inherit;border:1px solid var(--wcm-color-overlay)}button:disabled::after{background-color:transparent}.wcm-icon-left svg{margin-right:5px}.wcm-icon-right svg{margin-left:5px}button:active::after{background-color:var(--wcm-color-overlay)}.wcm-ghost,.wcm-ghost:active::after,.wcm-outline{background-color:transparent}.wcm-ghost:active{opacity:.5}@media(hover:hover){button:hover::after{background-color:var(--wcm-color-overlay)}.wcm-ghost:hover::after{background-color:transparent}.wcm-ghost:hover{opacity:.5}}button:disabled{background-color:var(--wcm-color-bg-3);pointer-events:none}.wcm-ghost::after{border-color:transparent}.wcm-ghost path{fill:var(--wcm-color-fg-2)}.wcm-outline path{fill:var(--wcm-accent-color)}.wcm-outline:disabled{background-color:transparent;opacity:.5}`;
    __defProp$x = Object.defineProperty;
    __getOwnPropDesc$x = Object.getOwnPropertyDescriptor;
    __decorateClass$x = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$x(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$x(target, key, result);
      return result;
    };
    WcmButton = class extends s7 {
      constructor() {
        super(...arguments);
        this.disabled = false;
        this.iconLeft = void 0;
        this.iconRight = void 0;
        this.onClick = () => null;
        this.variant = "default";
      }
      // -- render ------------------------------------------------------- //
      render() {
        const classes = {
          "wcm-icon-left": this.iconLeft !== void 0,
          "wcm-icon-right": this.iconRight !== void 0,
          "wcm-ghost": this.variant === "ghost",
          "wcm-outline": this.variant === "outline"
        };
        let textColor = "inverse";
        if (this.variant === "ghost") {
          textColor = "secondary";
        }
        if (this.variant === "outline") {
          textColor = "accent";
        }
        return x4`<button class="${o9(classes)}" ?disabled="${this.disabled}" @click="${this.onClick}">${this.iconLeft}<wcm-text variant="small-regular" color="${textColor}"><slot></slot></wcm-text>${this.iconRight}</button>`;
      }
    };
    WcmButton.styles = [ThemeUtil.globalCss, styles$t];
    __decorateClass$x([
      n9({ type: Boolean })
    ], WcmButton.prototype, "disabled", 2);
    __decorateClass$x([
      n9()
    ], WcmButton.prototype, "iconLeft", 2);
    __decorateClass$x([
      n9()
    ], WcmButton.prototype, "iconRight", 2);
    __decorateClass$x([
      n9()
    ], WcmButton.prototype, "onClick", 2);
    __decorateClass$x([
      n9()
    ], WcmButton.prototype, "variant", 2);
    WcmButton = __decorateClass$x([
      e6("wcm-button")
    ], WcmButton);
    styles$s = i4`:host{display:inline-block}button{padding:0 15px 1px;height:40px;border-radius:var(--wcm-button-border-radius);color:var(--wcm-accent-fill-color);background-color:var(--wcm-accent-color)}button::after{content:'';top:0;bottom:0;left:0;right:0;position:absolute;background-color:transparent;border-radius:inherit;transition:background-color .2s ease;border:1px solid var(--wcm-color-overlay)}button:active::after{background-color:var(--wcm-color-overlay)}button:disabled{padding-bottom:0;background-color:var(--wcm-color-bg-3);color:var(--wcm-color-fg-3)}.wcm-secondary{color:var(--wcm-accent-color);background-color:transparent}.wcm-secondary::after{display:none}@media(hover:hover){button:hover::after{background-color:var(--wcm-color-overlay)}}`;
    __defProp$w = Object.defineProperty;
    __getOwnPropDesc$w = Object.getOwnPropertyDescriptor;
    __decorateClass$w = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$w(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$w(target, key, result);
      return result;
    };
    WcmButtonBig = class extends s7 {
      constructor() {
        super(...arguments);
        this.disabled = false;
        this.variant = "primary";
      }
      // -- render ------------------------------------------------------- //
      render() {
        const classes = {
          "wcm-secondary": this.variant === "secondary"
        };
        return x4`<button ?disabled="${this.disabled}" class="${o9(classes)}"><slot></slot></button>`;
      }
    };
    WcmButtonBig.styles = [ThemeUtil.globalCss, styles$s];
    __decorateClass$w([
      n9({ type: Boolean })
    ], WcmButtonBig.prototype, "disabled", 2);
    __decorateClass$w([
      n9()
    ], WcmButtonBig.prototype, "variant", 2);
    WcmButtonBig = __decorateClass$w([
      e6("wcm-button-big")
    ], WcmButtonBig);
    styles$r = i4`:host{background-color:var(--wcm-color-bg-2);border-top:1px solid var(--wcm-color-bg-3)}div{padding:10px 20px;display:inherit;flex-direction:inherit;align-items:inherit;width:inherit;justify-content:inherit}`;
    __defProp$v = Object.defineProperty;
    __getOwnPropDesc$v = Object.getOwnPropertyDescriptor;
    __decorateClass$v = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$v(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$v(target, key, result);
      return result;
    };
    WcmInfoFooter = class extends s7 {
      // -- render ------------------------------------------------------- //
      render() {
        return x4`<div><slot></slot></div>`;
      }
    };
    WcmInfoFooter.styles = [ThemeUtil.globalCss, styles$r];
    WcmInfoFooter = __decorateClass$v([
      e6("wcm-info-footer")
    ], WcmInfoFooter);
    SvgUtil = {
      CROSS_ICON: b5`<svg width="12" height="12" viewBox="0 0 12 12"><path d="M9.94 11A.75.75 0 1 0 11 9.94L7.414 6.353a.5.5 0 0 1 0-.708L11 2.061A.75.75 0 1 0 9.94 1L6.353 4.586a.5.5 0 0 1-.708 0L2.061 1A.75.75 0 0 0 1 2.06l3.586 3.586a.5.5 0 0 1 0 .708L1 9.939A.75.75 0 1 0 2.06 11l3.586-3.586a.5.5 0 0 1 .708 0L9.939 11Z" fill="#fff"/></svg>`,
      WALLET_CONNECT_LOGO: b5`<svg width="178" height="29" viewBox="0 0 178 29" id="wcm-wc-logo"><path d="M10.683 7.926c5.284-5.17 13.85-5.17 19.134 0l.636.623a.652.652 0 0 1 0 .936l-2.176 2.129a.343.343 0 0 1-.478 0l-.875-.857c-3.686-3.607-9.662-3.607-13.348 0l-.937.918a.343.343 0 0 1-.479 0l-2.175-2.13a.652.652 0 0 1 0-.936l.698-.683Zm23.633 4.403 1.935 1.895a.652.652 0 0 1 0 .936l-8.73 8.543a.687.687 0 0 1-.956 0L20.37 17.64a.172.172 0 0 0-.239 0l-6.195 6.063a.687.687 0 0 1-.957 0l-8.73-8.543a.652.652 0 0 1 0-.936l1.936-1.895a.687.687 0 0 1 .957 0l6.196 6.064a.172.172 0 0 0 .239 0l6.195-6.064a.687.687 0 0 1 .957 0l6.196 6.064a.172.172 0 0 0 .24 0l6.195-6.064a.687.687 0 0 1 .956 0ZM48.093 20.948l2.338-9.355c.139-.515.258-1.07.416-1.942.12.872.258 1.427.357 1.942l2.022 9.355h4.181l3.528-13.874h-3.21l-1.943 8.523a24.825 24.825 0 0 0-.456 2.457c-.158-.931-.317-1.625-.495-2.438l-1.883-8.542h-4.201l-2.042 8.542a41.204 41.204 0 0 0-.475 2.438 41.208 41.208 0 0 0-.476-2.438l-1.903-8.542h-3.349l3.508 13.874h4.083ZM63.33 21.304c1.585 0 2.596-.654 3.11-1.605-.059.297-.078.595-.078.892v.357h2.655V15.22c0-2.735-1.248-4.32-4.3-4.32-2.636 0-4.36 1.466-4.52 3.487h2.914c.1-.891.734-1.426 1.705-1.426.911 0 1.407.515 1.407 1.11 0 .435-.258.693-1.03.792l-1.388.159c-2.061.257-3.825 1.01-3.825 3.19 0 1.982 1.645 3.092 3.35 3.092Zm.891-2.041c-.773 0-1.348-.436-1.348-1.19 0-.733.655-1.09 1.645-1.268l.674-.119c.575-.118.892-.218 1.09-.396v.912c0 1.228-.892 2.06-2.06 2.06ZM70.398 7.074v13.874h2.874V7.074h-2.874ZM74.934 7.074v13.874h2.874V7.074h-2.874ZM84.08 21.304c2.735 0 4.5-1.546 4.697-3.567h-2.893c-.139.892-.892 1.387-1.804 1.387-1.228 0-2.12-.99-2.14-2.358h6.897v-.555c0-3.21-1.764-5.312-4.816-5.312-2.933 0-4.994 2.062-4.994 5.173 0 3.37 2.12 5.232 5.053 5.232Zm-2.16-6.421c.119-1.11.932-1.922 2.081-1.922 1.11 0 1.883.772 1.903 1.922H81.92ZM94.92 21.146c.633 0 1.248-.1 1.525-.179v-2.18c-.218.04-.475.06-.693.06-1.05 0-1.427-.595-1.427-1.566v-3.805h2.338v-2.24h-2.338V7.788H91.47v3.448H89.37v2.24h2.1v4.201c0 2.3 1.15 3.469 3.45 3.469ZM104.62 21.304c3.924 0 6.302-2.299 6.599-5.608h-3.111c-.238 1.803-1.506 3.032-3.369 3.032-2.2 0-3.746-1.784-3.746-4.796 0-2.953 1.605-4.638 3.805-4.638 1.883 0 2.953 1.15 3.171 2.834h3.191c-.317-3.448-2.854-5.41-6.342-5.41-3.984 0-7.036 2.695-7.036 7.214 0 4.677 2.676 7.372 6.838 7.372ZM117.449 21.304c2.993 0 5.114-1.882 5.114-5.172 0-3.23-2.121-5.233-5.114-5.233-2.972 0-5.093 2.002-5.093 5.233 0 3.29 2.101 5.172 5.093 5.172Zm0-2.22c-1.327 0-2.18-1.09-2.18-2.952 0-1.903.892-2.973 2.18-2.973 1.308 0 2.2 1.07 2.2 2.973 0 1.862-.872 2.953-2.2 2.953ZM126.569 20.948v-5.689c0-1.208.753-2.1 1.823-2.1 1.011 0 1.606.773 1.606 2.06v5.729h2.873v-6.144c0-2.339-1.229-3.905-3.428-3.905-1.526 0-2.458.734-2.953 1.606a5.31 5.31 0 0 0 .079-.892v-.377h-2.874v9.712h2.874ZM137.464 20.948v-5.689c0-1.208.753-2.1 1.823-2.1 1.011 0 1.606.773 1.606 2.06v5.729h2.873v-6.144c0-2.339-1.228-3.905-3.428-3.905-1.526 0-2.458.734-2.953 1.606a5.31 5.31 0 0 0 .079-.892v-.377h-2.874v9.712h2.874ZM149.949 21.304c2.735 0 4.499-1.546 4.697-3.567h-2.893c-.139.892-.892 1.387-1.804 1.387-1.228 0-2.12-.99-2.14-2.358h6.897v-.555c0-3.21-1.764-5.312-4.816-5.312-2.933 0-4.994 2.062-4.994 5.173 0 3.37 2.12 5.232 5.053 5.232Zm-2.16-6.421c.119-1.11.932-1.922 2.081-1.922 1.11 0 1.883.772 1.903 1.922h-3.984ZM160.876 21.304c3.013 0 4.658-1.645 4.975-4.201h-2.874c-.099 1.07-.713 1.982-2.001 1.982-1.309 0-2.2-1.21-2.2-2.993 0-1.942 1.03-2.933 2.259-2.933 1.209 0 1.803.872 1.883 1.882h2.873c-.218-2.358-1.823-4.142-4.776-4.142-2.874 0-5.153 1.903-5.153 5.193 0 3.25 1.923 5.212 5.014 5.212ZM172.067 21.146c.634 0 1.248-.1 1.526-.179v-2.18c-.218.04-.476.06-.694.06-1.05 0-1.427-.595-1.427-1.566v-3.805h2.339v-2.24h-2.339V7.788h-2.854v3.448h-2.1v2.24h2.1v4.201c0 2.3 1.15 3.469 3.449 3.469Z" fill="#fff"/></svg>`,
      WALLET_CONNECT_ICON: b5`<svg width="28" height="20" viewBox="0 0 28 20"><g clip-path="url(#a)"><path d="M7.386 6.482c3.653-3.576 9.575-3.576 13.228 0l.44.43a.451.451 0 0 1 0 .648L19.55 9.033a.237.237 0 0 1-.33 0l-.606-.592c-2.548-2.496-6.68-2.496-9.228 0l-.648.634a.237.237 0 0 1-.33 0L6.902 7.602a.451.451 0 0 1 0-.647l.483-.473Zm16.338 3.046 1.339 1.31a.451.451 0 0 1 0 .648l-6.035 5.909a.475.475 0 0 1-.662 0L14.083 13.2a.119.119 0 0 0-.166 0l-4.283 4.194a.475.475 0 0 1-.662 0l-6.035-5.91a.451.451 0 0 1 0-.647l1.338-1.31a.475.475 0 0 1 .662 0l4.283 4.194c.046.044.12.044.166 0l4.283-4.194a.475.475 0 0 1 .662 0l4.283 4.194c.046.044.12.044.166 0l4.283-4.194a.475.475 0 0 1 .662 0Z" fill="#000000"/></g><defs><clipPath id="a"><path fill="#ffffff" d="M0 0h28v20H0z"/></clipPath></defs></svg>`,
      WALLET_CONNECT_ICON_COLORED: b5`<svg width="96" height="96" fill="none"><path fill="#fff" d="M25.322 33.597c12.525-12.263 32.83-12.263 45.355 0l1.507 1.476a1.547 1.547 0 0 1 0 2.22l-5.156 5.048a.814.814 0 0 1-1.134 0l-2.074-2.03c-8.737-8.555-22.903-8.555-31.64 0l-2.222 2.175a.814.814 0 0 1-1.134 0l-5.156-5.049a1.547 1.547 0 0 1 0-2.22l1.654-1.62Zm56.019 10.44 4.589 4.494a1.547 1.547 0 0 1 0 2.22l-20.693 20.26a1.628 1.628 0 0 1-2.267 0L48.283 56.632a.407.407 0 0 0-.567 0L33.03 71.012a1.628 1.628 0 0 1-2.268 0L10.07 50.75a1.547 1.547 0 0 1 0-2.22l4.59-4.494a1.628 1.628 0 0 1 2.267 0l14.687 14.38c.156.153.41.153.567 0l14.685-14.38a1.628 1.628 0 0 1 2.268 0l14.687 14.38c.156.153.41.153.567 0l14.686-14.38a1.628 1.628 0 0 1 2.268 0Z"/><path stroke="#000" d="M25.672 33.954c12.33-12.072 32.325-12.072 44.655 0l1.508 1.476a1.047 1.047 0 0 1 0 1.506l-5.157 5.048a.314.314 0 0 1-.434 0l-2.074-2.03c-8.932-8.746-23.409-8.746-32.34 0l-2.222 2.174a.314.314 0 0 1-.434 0l-5.157-5.048a1.047 1.047 0 0 1 0-1.506l1.655-1.62Zm55.319 10.44 4.59 4.494a1.047 1.047 0 0 1 0 1.506l-20.694 20.26a1.128 1.128 0 0 1-1.568 0l-14.686-14.38a.907.907 0 0 0-1.267 0L32.68 70.655a1.128 1.128 0 0 1-1.568 0L10.42 50.394a1.047 1.047 0 0 1 0-1.506l4.59-4.493a1.128 1.128 0 0 1 1.567 0l14.687 14.379a.907.907 0 0 0 1.266 0l-.35-.357.35.357 14.686-14.38a1.128 1.128 0 0 1 1.568 0l14.687 14.38a.907.907 0 0 0 1.267 0l14.686-14.38a1.128 1.128 0 0 1 1.568 0Z"/></svg>`,
      BACK_ICON: b5`<svg width="10" height="18" viewBox="0 0 10 18"><path fill-rule="evenodd" clip-rule="evenodd" d="M8.735.179a.75.75 0 0 1 .087 1.057L2.92 8.192a1.25 1.25 0 0 0 0 1.617l5.902 6.956a.75.75 0 1 1-1.144.97L1.776 10.78a2.75 2.75 0 0 1 0-3.559L7.678.265A.75.75 0 0 1 8.735.18Z" fill="#fff"/></svg>`,
      COPY_ICON: b5`<svg width="24" height="24" fill="none"><path fill="#fff" fill-rule="evenodd" d="M7.01 7.01c.03-1.545.138-2.5.535-3.28A5 5 0 0 1 9.73 1.545C10.8 1 12.2 1 15 1c2.8 0 4.2 0 5.27.545a5 5 0 0 1 2.185 2.185C23 4.8 23 6.2 23 9c0 2.8 0 4.2-.545 5.27a5 5 0 0 1-2.185 2.185c-.78.397-1.735.505-3.28.534l-.001.01c-.03 1.54-.138 2.493-.534 3.27a5 5 0 0 1-2.185 2.186C13.2 23 11.8 23 9 23c-2.8 0-4.2 0-5.27-.545a5 5 0 0 1-2.185-2.185C1 19.2 1 17.8 1 15c0-2.8 0-4.2.545-5.27A5 5 0 0 1 3.73 7.545C4.508 7.149 5.46 7.04 7 7.01h.01ZM15 15.5c-1.425 0-2.403-.001-3.162-.063-.74-.06-1.139-.172-1.427-.319a3.5 3.5 0 0 1-1.53-1.529c-.146-.288-.257-.686-.318-1.427C8.501 11.403 8.5 10.425 8.5 9c0-1.425.001-2.403.063-3.162.06-.74.172-1.139.318-1.427a3.5 3.5 0 0 1 1.53-1.53c.288-.146.686-.257 1.427-.318.759-.062 1.737-.063 3.162-.063 1.425 0 2.403.001 3.162.063.74.06 1.139.172 1.427.318a3.5 3.5 0 0 1 1.53 1.53c.146.288.257.686.318 1.427.062.759.063 1.737.063 3.162 0 1.425-.001 2.403-.063 3.162-.06.74-.172 1.139-.319 1.427a3.5 3.5 0 0 1-1.529 1.53c-.288.146-.686.257-1.427.318-.759.062-1.737.063-3.162.063ZM7 8.511c-.444.009-.825.025-1.162.052-.74.06-1.139.172-1.427.318a3.5 3.5 0 0 0-1.53 1.53c-.146.288-.257.686-.318 1.427-.062.759-.063 1.737-.063 3.162 0 1.425.001 2.403.063 3.162.06.74.172 1.139.318 1.427a3.5 3.5 0 0 0 1.53 1.53c.288.146.686.257 1.427.318.759.062 1.737.063 3.162.063 1.425 0 2.403-.001 3.162-.063.74-.06 1.139-.172 1.427-.319a3.5 3.5 0 0 0 1.53-1.53c.146-.287.257-.685.318-1.426.027-.337.043-.718.052-1.162H15c-2.8 0-4.2 0-5.27-.545a5 5 0 0 1-2.185-2.185C7 13.2 7 11.8 7 9v-.489Z" clip-rule="evenodd"/></svg>`,
      RETRY_ICON: b5`<svg width="15" height="16" viewBox="0 0 15 16"><path d="M6.464 2.03A.75.75 0 0 0 5.403.97L2.08 4.293a1 1 0 0 0 0 1.414L5.403 9.03a.75.75 0 0 0 1.06-1.06L4.672 6.177a.25.25 0 0 1 .177-.427h2.085a4 4 0 1 1-3.93 4.746c-.077-.407-.405-.746-.82-.746-.414 0-.755.338-.7.748a5.501 5.501 0 1 0 5.45-6.248H4.848a.25.25 0 0 1-.177-.427L6.464 2.03Z" fill="#fff"/></svg>`,
      DESKTOP_ICON: b5`<svg width="16" height="16" viewBox="0 0 16 16"><path fill-rule="evenodd" clip-rule="evenodd" d="M0 5.98c0-1.85 0-2.775.394-3.466a3 3 0 0 1 1.12-1.12C2.204 1 3.13 1 4.98 1h6.04c1.85 0 2.775 0 3.466.394a3 3 0 0 1 1.12 1.12C16 3.204 16 4.13 16 5.98v1.04c0 1.85 0 2.775-.394 3.466a3 3 0 0 1-1.12 1.12C13.796 12 12.87 12 11.02 12H4.98c-1.85 0-2.775 0-3.466-.394a3 3 0 0 1-1.12-1.12C0 9.796 0 8.87 0 7.02V5.98ZM4.98 2.5h6.04c.953 0 1.568.001 2.034.043.446.04.608.108.69.154a1.5 1.5 0 0 1 .559.56c.046.08.114.243.154.69.042.465.043 1.08.043 2.033v1.04c0 .952-.001 1.568-.043 2.034-.04.446-.108.608-.154.69a1.499 1.499 0 0 1-.56.559c-.08.046-.243.114-.69.154-.466.042-1.08.043-2.033.043H4.98c-.952 0-1.568-.001-2.034-.043-.446-.04-.608-.108-.69-.154a1.5 1.5 0 0 1-.559-.56c-.046-.08-.114-.243-.154-.69-.042-.465-.043-1.08-.043-2.033V5.98c0-.952.001-1.568.043-2.034.04-.446.108-.608.154-.69a1.5 1.5 0 0 1 .56-.559c.08-.046.243-.114.69-.154.465-.042 1.08-.043 2.033-.043Z" fill="#fff"/><path d="M4 14.25a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1-.75-.75Z" fill="#fff"/></svg>`,
      MOBILE_ICON: b5`<svg width="16" height="16" viewBox="0 0 16 16"><path d="M6.75 5a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5Z" fill="#fff"/><path fill-rule="evenodd" clip-rule="evenodd" d="M3 4.98c0-1.85 0-2.775.394-3.466a3 3 0 0 1 1.12-1.12C5.204 0 6.136 0 8 0s2.795 0 3.486.394a3 3 0 0 1 1.12 1.12C13 2.204 13 3.13 13 4.98v6.04c0 1.85 0 2.775-.394 3.466a3 3 0 0 1-1.12 1.12C10.796 16 9.864 16 8 16s-2.795 0-3.486-.394a3 3 0 0 1-1.12-1.12C3 13.796 3 12.87 3 11.02V4.98Zm8.5 0v6.04c0 .953-.001 1.568-.043 2.034-.04.446-.108.608-.154.69a1.499 1.499 0 0 1-.56.559c-.08.045-.242.113-.693.154-.47.042-1.091.043-2.05.043-.959 0-1.58-.001-2.05-.043-.45-.04-.613-.109-.693-.154a1.5 1.5 0 0 1-.56-.56c-.046-.08-.114-.243-.154-.69-.042-.466-.043-1.08-.043-2.033V4.98c0-.952.001-1.568.043-2.034.04-.446.108-.608.154-.69a1.5 1.5 0 0 1 .56-.559c.08-.045.243-.113.693-.154C6.42 1.501 7.041 1.5 8 1.5c.959 0 1.58.001 2.05.043.45.04.613.109.693.154a1.5 1.5 0 0 1 .56.56c.046.08.114.243.154.69.042.465.043 1.08.043 2.033Z" fill="#fff"/></svg>`,
      ARROW_DOWN_ICON: b5`<svg width="14" height="14" viewBox="0 0 14 14"><path d="M2.28 7.47a.75.75 0 0 0-1.06 1.06l5.25 5.25a.75.75 0 0 0 1.06 0l5.25-5.25a.75.75 0 0 0-1.06-1.06l-3.544 3.543a.25.25 0 0 1-.426-.177V.75a.75.75 0 0 0-1.5 0v10.086a.25.25 0 0 1-.427.176L2.28 7.47Z" fill="#fff"/></svg>`,
      ARROW_UP_RIGHT_ICON: b5`<svg width="15" height="14" fill="none"><path d="M4.5 1.75A.75.75 0 0 1 5.25 1H12a1.5 1.5 0 0 1 1.5 1.5v6.75a.75.75 0 0 1-1.5 0V4.164a.25.25 0 0 0-.427-.176L4.061 11.5A.75.75 0 0 1 3 10.44l7.513-7.513a.25.25 0 0 0-.177-.427H5.25a.75.75 0 0 1-.75-.75Z" fill="#fff"/></svg>`,
      ARROW_RIGHT_ICON: b5`<svg width="6" height="14" viewBox="0 0 6 14"><path fill-rule="evenodd" clip-rule="evenodd" d="M2.181 1.099a.75.75 0 0 1 1.024.279l2.433 4.258a2.75 2.75 0 0 1 0 2.729l-2.433 4.257a.75.75 0 1 1-1.303-.744L4.335 7.62a1.25 1.25 0 0 0 0-1.24L1.902 2.122a.75.75 0 0 1 .28-1.023Z" fill="#fff"/></svg>`,
      QRCODE_ICON: b5`<svg width="25" height="24" viewBox="0 0 25 24"><path d="M23.748 9a.748.748 0 0 0 .748-.752c-.018-2.596-.128-4.07-.784-5.22a6 6 0 0 0-2.24-2.24c-1.15-.656-2.624-.766-5.22-.784a.748.748 0 0 0-.752.748c0 .414.335.749.748.752 1.015.007 1.82.028 2.494.088.995.09 1.561.256 1.988.5.7.398 1.28.978 1.679 1.678.243.427.41.993.498 1.988.061.675.082 1.479.09 2.493a.753.753 0 0 0 .75.749ZM3.527.788C4.677.132 6.152.022 8.747.004A.748.748 0 0 1 9.5.752a.753.753 0 0 1-.749.752c-1.014.007-1.818.028-2.493.088-.995.09-1.561.256-1.988.5-.7.398-1.28.978-1.679 1.678-.243.427-.41.993-.499 1.988-.06.675-.081 1.479-.088 2.493A.753.753 0 0 1 1.252 9a.748.748 0 0 1-.748-.752c.018-2.596.128-4.07.784-5.22a6 6 0 0 1 2.24-2.24ZM1.252 15a.748.748 0 0 0-.748.752c.018 2.596.128 4.07.784 5.22a6 6 0 0 0 2.24 2.24c1.15.656 2.624.766 5.22.784a.748.748 0 0 0 .752-.748.753.753 0 0 0-.749-.752c-1.014-.007-1.818-.028-2.493-.089-.995-.089-1.561-.255-1.988-.498a4.5 4.5 0 0 1-1.679-1.68c-.243-.426-.41-.992-.499-1.987-.06-.675-.081-1.479-.088-2.493A.753.753 0 0 0 1.252 15ZM22.996 15.749a.753.753 0 0 1 .752-.749c.415 0 .751.338.748.752-.018 2.596-.128 4.07-.784 5.22a6 6 0 0 1-2.24 2.24c-1.15.656-2.624.766-5.22.784a.748.748 0 0 1-.752-.748c0-.414.335-.749.748-.752 1.015-.007 1.82-.028 2.494-.089.995-.089 1.561-.255 1.988-.498a4.5 4.5 0 0 0 1.679-1.68c.243-.426.41-.992.498-1.987.061-.675.082-1.479.09-2.493Z" fill="#fff"/><path fill-rule="evenodd" clip-rule="evenodd" d="M7 4a2.5 2.5 0 0 0-2.5 2.5v2A2.5 2.5 0 0 0 7 11h2a2.5 2.5 0 0 0 2.5-2.5v-2A2.5 2.5 0 0 0 9 4H7Zm2 1.5H7a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1ZM13.5 6.5A2.5 2.5 0 0 1 16 4h2a2.5 2.5 0 0 1 2.5 2.5v2A2.5 2.5 0 0 1 18 11h-2a2.5 2.5 0 0 1-2.5-2.5v-2Zm2.5-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1ZM7 13a2.5 2.5 0 0 0-2.5 2.5v2A2.5 2.5 0 0 0 7 20h2a2.5 2.5 0 0 0 2.5-2.5v-2A2.5 2.5 0 0 0 9 13H7Zm2 1.5H7a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1Z" fill="#fff"/><path d="M13.5 15.5c0-.465 0-.697.038-.89a2 2 0 0 1 1.572-1.572C15.303 13 15.535 13 16 13v2.5h-2.5ZM18 13c.465 0 .697 0 .89.038a2 2 0 0 1 1.572 1.572c.038.193.038.425.038.89H18V13ZM18 17.5h2.5c0 .465 0 .697-.038.89a2 2 0 0 1-1.572 1.572C18.697 20 18.465 20 18 20v-2.5ZM13.5 17.5H16V20c-.465 0-.697 0-.89-.038a2 2 0 0 1-1.572-1.572c-.038-.193-.038-.425-.038-.89Z" fill="#fff"/></svg>`,
      SCAN_ICON: b5`<svg width="16" height="16" fill="none"><path fill="#fff" d="M10 15.216c0 .422.347.763.768.74 1.202-.064 2.025-.222 2.71-.613a5.001 5.001 0 0 0 1.865-1.866c.39-.684.549-1.507.613-2.709a.735.735 0 0 0-.74-.768.768.768 0 0 0-.76.732c-.009.157-.02.306-.032.447-.073.812-.206 1.244-.384 1.555-.31.545-.761.996-1.306 1.306-.311.178-.743.311-1.555.384-.141.013-.29.023-.447.032a.768.768 0 0 0-.732.76ZM10 .784c0 .407.325.737.732.76.157.009.306.02.447.032.812.073 1.244.206 1.555.384a3.5 3.5 0 0 1 1.306 1.306c.178.311.311.743.384 1.555.013.142.023.29.032.447a.768.768 0 0 0 .76.732.734.734 0 0 0 .74-.768c-.064-1.202-.222-2.025-.613-2.71A5 5 0 0 0 13.477.658c-.684-.39-1.507-.549-2.709-.613a.735.735 0 0 0-.768.74ZM5.232.044A.735.735 0 0 1 6 .784a.768.768 0 0 1-.732.76c-.157.009-.305.02-.447.032-.812.073-1.244.206-1.555.384A3.5 3.5 0 0 0 1.96 3.266c-.178.311-.311.743-.384 1.555-.013.142-.023.29-.032.447A.768.768 0 0 1 .784 6a.735.735 0 0 1-.74-.768c.064-1.202.222-2.025.613-2.71A5 5 0 0 1 2.523.658C3.207.267 4.03.108 5.233.044ZM5.268 14.456a.768.768 0 0 1 .732.76.734.734 0 0 1-.768.74c-1.202-.064-2.025-.222-2.71-.613a5 5 0 0 1-1.865-1.866c-.39-.684-.549-1.507-.613-2.709A.735.735 0 0 1 .784 10c.407 0 .737.325.76.732.009.157.02.306.032.447.073.812.206 1.244.384 1.555a3.5 3.5 0 0 0 1.306 1.306c.311.178.743.311 1.555.384.142.013.29.023.447.032Z"/></svg>`,
      CHECKMARK_ICON: b5`<svg width="13" height="12" viewBox="0 0 13 12"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.155.132a.75.75 0 0 1 .232 1.035L5.821 11.535a1 1 0 0 1-1.626.09L.665 7.21a.75.75 0 1 1 1.17-.937L4.71 9.867a.25.25 0 0 0 .406-.023L11.12.364a.75.75 0 0 1 1.035-.232Z" fill="#fff"/></svg>`,
      SEARCH_ICON: b5`<svg width="20" height="21"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.432 13.992c-.354-.353-.91-.382-1.35-.146a5.5 5.5 0 1 1 2.265-2.265c-.237.441-.208.997.145 1.35l3.296 3.296a.75.75 0 1 1-1.06 1.061l-3.296-3.296Zm.06-5a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" fill="#949E9E"/></svg>`,
      WALLET_PLACEHOLDER: b5`<svg width="60" height="60" fill="none" viewBox="0 0 60 60"><g clip-path="url(#q)"><path id="wallet-placeholder-fill" fill="#fff" d="M0 24.9c0-9.251 0-13.877 1.97-17.332a15 15 0 0 1 5.598-5.597C11.023 0 15.648 0 24.9 0h10.2c9.252 0 13.877 0 17.332 1.97a15 15 0 0 1 5.597 5.598C60 11.023 60 15.648 60 24.9v10.2c0 9.252 0 13.877-1.97 17.332a15.001 15.001 0 0 1-5.598 5.597C48.977 60 44.352 60 35.1 60H24.9c-9.251 0-13.877 0-17.332-1.97a15 15 0 0 1-5.597-5.598C0 48.977 0 44.352 0 35.1V24.9Z"/><path id="wallet-placeholder-dash" stroke="#000" stroke-dasharray="4 4" stroke-width="1.5" d="M.04 41.708a231.598 231.598 0 0 1-.039-4.403l.75-.001L.75 35.1v-2.55H0v-5.1h.75V24.9l.001-2.204h-.75c.003-1.617.011-3.077.039-4.404l.75.016c.034-1.65.099-3.08.218-4.343l-.746-.07c.158-1.678.412-3.083.82-4.316l.713.236c.224-.679.497-1.296.827-1.875a14.25 14.25 0 0 1 1.05-1.585L3.076 5.9A15 15 0 0 1 5.9 3.076l.455.596a14.25 14.25 0 0 1 1.585-1.05c.579-.33 1.196-.603 1.875-.827l-.236-.712C10.812.674 12.217.42 13.895.262l.07.746C15.23.89 16.66.824 18.308.79l-.016-.75C19.62.012 21.08.004 22.695.001l.001.75L24.9.75h2.55V0h5.1v.75h2.55l2.204.001v-.75c1.617.003 3.077.011 4.404.039l-.016.75c1.65.034 3.08.099 4.343.218l.07-.746c1.678.158 3.083.412 4.316.82l-.236.713c.679.224 1.296.497 1.875.827a14.24 14.24 0 0 1 1.585 1.05l.455-.596A14.999 14.999 0 0 1 56.924 5.9l-.596.455c.384.502.735 1.032 1.05 1.585.33.579.602 1.196.827 1.875l.712-.236c.409 1.233.663 2.638.822 4.316l-.747.07c.119 1.264.184 2.694.218 4.343l.75-.016c.028 1.327.036 2.787.039 4.403l-.75.001.001 2.204v2.55H60v5.1h-.75v2.55l-.001 2.204h.75a231.431 231.431 0 0 1-.039 4.404l-.75-.016c-.034 1.65-.099 3.08-.218 4.343l.747.07c-.159 1.678-.413 3.083-.822 4.316l-.712-.236a10.255 10.255 0 0 1-.827 1.875 14.242 14.242 0 0 1-1.05 1.585l.596.455a14.997 14.997 0 0 1-2.824 2.824l-.455-.596c-.502.384-1.032.735-1.585 1.05-.579.33-1.196.602-1.875.827l.236.712c-1.233.409-2.638.663-4.316.822l-.07-.747c-1.264.119-2.694.184-4.343.218l.016.75c-1.327.028-2.787.036-4.403.039l-.001-.75-2.204.001h-2.55V60h-5.1v-.75H24.9l-2.204-.001v.75a231.431 231.431 0 0 1-4.404-.039l.016-.75c-1.65-.034-3.08-.099-4.343-.218l-.07.747c-1.678-.159-3.083-.413-4.316-.822l.236-.712a10.258 10.258 0 0 1-1.875-.827 14.252 14.252 0 0 1-1.585-1.05l-.455.596A14.999 14.999 0 0 1 3.076 54.1l.596-.455a14.24 14.24 0 0 1-1.05-1.585 10.259 10.259 0 0 1-.827-1.875l-.712.236C.674 49.188.42 47.783.262 46.105l.746-.07C.89 44.77.824 43.34.79 41.692l-.75.016Z"/><path fill="#fff" fill-rule="evenodd" d="M35.643 32.145c-.297-.743-.445-1.114-.401-1.275a.42.42 0 0 1 .182-.27c.134-.1.463-.1 1.123-.1.742 0 1.499.046 2.236-.05a6 6 0 0 0 5.166-5.166c.051-.39.051-.855.051-1.784 0-.928 0-1.393-.051-1.783a6 6 0 0 0-5.166-5.165c-.39-.052-.854-.052-1.783-.052h-7.72c-4.934 0-7.401 0-9.244 1.051a8 8 0 0 0-2.985 2.986C16.057 22.28 16.003 24.58 16 29 15.998 31.075 16 33.15 16 35.224A7.778 7.778 0 0 0 23.778 43H28.5c1.394 0 2.09 0 2.67-.116a6 6 0 0 0 4.715-4.714c.115-.58.115-1.301.115-2.744 0-1.31 0-1.964-.114-2.49a4.998 4.998 0 0 0-.243-.792Z" clip-rule="evenodd"/><path fill="#9EA9A9" fill-rule="evenodd" d="M37 18h-7.72c-2.494 0-4.266.002-5.647.126-1.361.122-2.197.354-2.854.728a6.5 6.5 0 0 0-2.425 2.426c-.375.657-.607 1.492-.729 2.853-.11 1.233-.123 2.777-.125 4.867 0 .7 0 1.05.097 1.181.096.13.182.181.343.2.163.02.518-.18 1.229-.581a6.195 6.195 0 0 1 3.053-.8H37c.977 0 1.32-.003 1.587-.038a4.5 4.5 0 0 0 3.874-3.874c.036-.268.039-.611.039-1.588 0-.976-.003-1.319-.038-1.587a4.5 4.5 0 0 0-3.875-3.874C38.32 18.004 37.977 18 37 18Zm-7.364 12.5h-7.414a4.722 4.722 0 0 0-4.722 4.723 6.278 6.278 0 0 0 6.278 6.278H28.5c1.466 0 1.98-.008 2.378-.087a4.5 4.5 0 0 0 3.535-3.536c.08-.397.087-.933.087-2.451 0-1.391-.009-1.843-.08-2.17a3.5 3.5 0 0 0-2.676-2.676c-.328-.072-.762-.08-2.108-.08Z" clip-rule="evenodd"/></g><defs><clipPath id="q"><path fill="#fff" d="M0 0h60v60H0z"/></clipPath></defs></svg>`,
      GLOBE_ICON: b5`<svg width="16" height="16" fill="none" viewBox="0 0 16 16"><path fill="#fff" fill-rule="evenodd" d="M15.5 8a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2.113.75c.301 0 .535.264.47.558a6.01 6.01 0 0 1-2.867 3.896c-.203.116-.42-.103-.334-.32.409-1.018.691-2.274.797-3.657a.512.512 0 0 1 .507-.477h1.427Zm.47-2.058c.065.294-.169.558-.47.558H11.96a.512.512 0 0 1-.507-.477c-.106-1.383-.389-2.638-.797-3.656-.087-.217.13-.437.333-.32a6.01 6.01 0 0 1 2.868 3.895Zm-4.402.558c.286 0 .515-.24.49-.525-.121-1.361-.429-2.534-.83-3.393-.279-.6-.549-.93-.753-1.112a.535.535 0 0 0-.724 0c-.204.182-.474.513-.754 1.112-.4.859-.708 2.032-.828 3.393a.486.486 0 0 0 .49.525h2.909Zm-5.415 0c.267 0 .486-.21.507-.477.106-1.383.389-2.638.797-3.656.087-.217-.13-.437-.333-.32a6.01 6.01 0 0 0-2.868 3.895c-.065.294.169.558.47.558H4.04ZM2.143 9.308c-.065-.294.169-.558.47-.558H4.04c.267 0 .486.21.507.477.106 1.383.389 2.639.797 3.657.087.217-.13.436-.333.32a6.01 6.01 0 0 1-2.868-3.896Zm3.913-.033a.486.486 0 0 1 .49-.525h2.909c.286 0 .515.24.49.525-.121 1.361-.428 2.535-.83 3.394-.279.6-.549.93-.753 1.112a.535.535 0 0 1-.724 0c-.204-.182-.474-.513-.754-1.112-.4-.859-.708-2.033-.828-3.394Z" clip-rule="evenodd"/></svg>`
    };
    styles$q = i4`.wcm-toolbar-placeholder{top:0;bottom:0;left:0;right:0;width:100%;position:absolute;display:block;pointer-events:none;height:100px;border-radius:calc(var(--wcm-background-border-radius) * .9);background-color:var(--wcm-background-color);background-position:center;background-size:cover}.wcm-toolbar{height:38px;display:flex;position:relative;margin:5px 15px 5px 5px;justify-content:space-between;align-items:center}.wcm-toolbar img,.wcm-toolbar svg{height:28px;object-position:left center;object-fit:contain}#wcm-wc-logo path{fill:var(--wcm-accent-fill-color)}button{width:28px;height:28px;border-radius:var(--wcm-icon-button-border-radius);border:0;display:flex;justify-content:center;align-items:center;cursor:pointer;background-color:var(--wcm-color-bg-1);box-shadow:0 0 0 1px var(--wcm-color-overlay)}button:active{background-color:var(--wcm-color-bg-2)}button svg{display:block;object-position:center}button path{fill:var(--wcm-color-fg-1)}.wcm-toolbar div{display:flex}@media(hover:hover){button:hover{background-color:var(--wcm-color-bg-2)}}`;
    __defProp$u = Object.defineProperty;
    __getOwnPropDesc$u = Object.getOwnPropertyDescriptor;
    __decorateClass$u = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$u(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$u(target, key, result);
      return result;
    };
    WcmModalBackcard = class extends s7 {
      // -- render ------------------------------------------------------- //
      render() {
        return x4`<div class="wcm-toolbar-placeholder"></div><div class="wcm-toolbar">${SvgUtil.WALLET_CONNECT_LOGO} <button @click="${ModalCtrl.close}">${SvgUtil.CROSS_ICON}</button></div>`;
      }
    };
    WcmModalBackcard.styles = [ThemeUtil.globalCss, styles$q];
    WcmModalBackcard = __decorateClass$u([
      e6("wcm-modal-backcard")
    ], WcmModalBackcard);
    styles$p = i4`main{padding:20px;padding-top:0;width:100%}`;
    __defProp$t = Object.defineProperty;
    __getOwnPropDesc$t = Object.getOwnPropertyDescriptor;
    __decorateClass$t = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$t(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$t(target, key, result);
      return result;
    };
    WcmModalContent = class extends s7 {
      // -- render ------------------------------------------------------- //
      render() {
        return x4`<main><slot></slot></main>`;
      }
    };
    WcmModalContent.styles = [ThemeUtil.globalCss, styles$p];
    WcmModalContent = __decorateClass$t([
      e6("wcm-modal-content")
    ], WcmModalContent);
    styles$o = i4`footer{padding:10px;display:flex;flex-direction:column;align-items:inherit;justify-content:inherit;border-top:1px solid var(--wcm-color-bg-2)}`;
    __defProp$s = Object.defineProperty;
    __getOwnPropDesc$s = Object.getOwnPropertyDescriptor;
    __decorateClass$s = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$s(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$s(target, key, result);
      return result;
    };
    WcmModalFooter = class extends s7 {
      // -- render ------------------------------------------------------- //
      render() {
        return x4`<footer><slot></slot></footer>`;
      }
    };
    WcmModalFooter.styles = [ThemeUtil.globalCss, styles$o];
    WcmModalFooter = __decorateClass$s([
      e6("wcm-modal-footer")
    ], WcmModalFooter);
    styles$n = i4`header{display:flex;justify-content:center;align-items:center;padding:20px;position:relative}.wcm-border{border-bottom:1px solid var(--wcm-color-bg-2);margin-bottom:20px}header button{padding:15px 20px}header button:active{opacity:.5}@media(hover:hover){header button:hover{opacity:.5}}.wcm-back-btn{position:absolute;left:0}.wcm-action-btn{position:absolute;right:0}path{fill:var(--wcm-accent-color)}`;
    __defProp$r = Object.defineProperty;
    __getOwnPropDesc$r = Object.getOwnPropertyDescriptor;
    __decorateClass$r = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$r(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$r(target, key, result);
      return result;
    };
    WcmModalHeader = class extends s7 {
      constructor() {
        super(...arguments);
        this.title = "";
        this.onAction = void 0;
        this.actionIcon = void 0;
        this.border = false;
      }
      // -- private ------------------------------------------------------ //
      backBtnTemplate() {
        return x4`<button class="wcm-back-btn" @click="${RouterCtrl.goBack}">${SvgUtil.BACK_ICON}</button>`;
      }
      actionBtnTemplate() {
        return x4`<button class="wcm-action-btn" @click="${this.onAction}">${this.actionIcon}</button>`;
      }
      // -- render ------------------------------------------------------- //
      render() {
        const classes = {
          "wcm-border": this.border
        };
        const backBtn = RouterCtrl.state.history.length > 1;
        const content = this.title ? x4`<wcm-text variant="big-bold">${this.title}</wcm-text>` : x4`<slot></slot>`;
        return x4`<header class="${o9(classes)}">${backBtn ? this.backBtnTemplate() : null} ${content} ${this.onAction ? this.actionBtnTemplate() : null}</header>`;
      }
    };
    WcmModalHeader.styles = [ThemeUtil.globalCss, styles$n];
    __decorateClass$r([
      n9()
    ], WcmModalHeader.prototype, "title", 2);
    __decorateClass$r([
      n9()
    ], WcmModalHeader.prototype, "onAction", 2);
    __decorateClass$r([
      n9()
    ], WcmModalHeader.prototype, "actionIcon", 2);
    __decorateClass$r([
      n9({ type: Boolean })
    ], WcmModalHeader.prototype, "border", 2);
    WcmModalHeader = __decorateClass$r([
      e6("wcm-modal-header")
    ], WcmModalHeader);
    UiUtil = {
      MOBILE_BREAKPOINT: 600,
      WCM_RECENT_WALLET_DATA: "WCM_RECENT_WALLET_DATA",
      EXPLORER_WALLET_URL: "https://explorer.walletconnect.com/?type=wallet",
      getShadowRootElement(root, selector) {
        const el = root.renderRoot.querySelector(selector);
        if (!el) {
          throw new Error(`${selector} not found`);
        }
        return el;
      },
      getWalletIcon({ id, image_id }) {
        const { walletImages } = ConfigCtrl.state;
        if (walletImages == null ? void 0 : walletImages[id]) {
          return walletImages[id];
        } else if (image_id) {
          return ExplorerCtrl.getWalletImageUrl(image_id);
        }
        return "";
      },
      getWalletName(name2, short = false) {
        return short && name2.length > 8 ? `${name2.substring(0, 8)}..` : name2;
      },
      isMobileAnimation() {
        return window.innerWidth <= UiUtil.MOBILE_BREAKPOINT;
      },
      async preloadImage(src2) {
        const imagePromise = new Promise((resolve, reject) => {
          const image = new Image();
          image.onload = resolve;
          image.onerror = reject;
          image.crossOrigin = "anonymous";
          image.src = src2;
        });
        return Promise.race([imagePromise, CoreUtil.wait(3e3)]);
      },
      getErrorMessage(err) {
        return err instanceof Error ? err.message : "Unknown Error";
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      debounce(func, timeout = 500) {
        let timer = void 0;
        return (...args) => {
          function next() {
            func(...args);
          }
          if (timer) {
            clearTimeout(timer);
          }
          timer = setTimeout(next, timeout);
        };
      },
      handleMobileLinking(wallet, target = "_self") {
        const { walletConnectUri } = OptionsCtrl.state;
        const { mobile, name: name2 } = wallet;
        const nativeUrl = mobile == null ? void 0 : mobile.native;
        const universalUrl = mobile == null ? void 0 : mobile.universal;
        UiUtil.setRecentWallet(wallet);
        function onRedirect(uri) {
          if (CoreUtil.isTelegram() && universalUrl) {
            const href = CoreUtil.formatUniversalUrl(universalUrl, uri, name2);
            CoreUtil.openHref(href, "_blank");
          } else if (nativeUrl) {
            const href = CoreUtil.formatNativeUrl(nativeUrl, uri, name2);
            CoreUtil.openHref(href, target);
          } else if (universalUrl) {
            const href = CoreUtil.formatUniversalUrl(universalUrl, uri, name2);
            CoreUtil.openHref(href, target);
          }
        }
        if (walletConnectUri) {
          onRedirect(walletConnectUri);
        }
      },
      handleAndroidLinking() {
        const { walletConnectUri } = OptionsCtrl.state;
        if (walletConnectUri) {
          CoreUtil.setWalletConnectAndroidDeepLink(walletConnectUri);
          CoreUtil.openHref(walletConnectUri, CoreUtil.isTelegram() ? "_blank" : "_self");
        }
      },
      async handleUriCopy() {
        const { walletConnectUri } = OptionsCtrl.state;
        if (walletConnectUri) {
          try {
            await navigator.clipboard.writeText(walletConnectUri);
            ToastCtrl.openToast("Link copied", "success");
          } catch (e10) {
            ToastCtrl.openToast("Failed to copy", "error");
          }
        }
      },
      getCustomImageUrls() {
        const { walletImages } = ConfigCtrl.state;
        const walletUrls = Object.values(walletImages != null ? walletImages : {});
        return Object.values(walletUrls);
      },
      truncate(value, strLen = 8) {
        if (value.length <= strLen) {
          return value;
        }
        return `${value.substring(0, 4)}...${value.substring(value.length - 4)}`;
      },
      setRecentWallet(wallet) {
        try {
          localStorage.setItem(UiUtil.WCM_RECENT_WALLET_DATA, JSON.stringify(wallet));
        } catch (e10) {
          console.info("Unable to set recent wallet");
        }
      },
      getRecentWallet() {
        try {
          const wallet = localStorage.getItem(UiUtil.WCM_RECENT_WALLET_DATA);
          if (wallet) {
            const json = JSON.parse(wallet);
            return json;
          }
          return void 0;
        } catch (e10) {
          console.info("Unable to get recent wallet");
        }
        return void 0;
      },
      caseSafeIncludes(str1, str2) {
        return str1.toUpperCase().includes(str2.toUpperCase());
      },
      openWalletExplorerUrl() {
        CoreUtil.openHref(UiUtil.EXPLORER_WALLET_URL, "_blank");
      },
      getCachedRouterWalletPlatforms() {
        const { desktop, mobile } = CoreUtil.getWalletRouterData();
        const isDesktop = Boolean(desktop == null ? void 0 : desktop.native);
        const isWeb = Boolean(desktop == null ? void 0 : desktop.universal);
        const isMobile2 = Boolean(mobile == null ? void 0 : mobile.native) || Boolean(mobile == null ? void 0 : mobile.universal);
        return { isDesktop, isMobile: isMobile2, isWeb };
      },
      goToConnectingView(wallet) {
        RouterCtrl.setData({ Wallet: wallet });
        const isMobileDevice = CoreUtil.isMobile();
        const { isDesktop, isWeb, isMobile: isMobile2 } = UiUtil.getCachedRouterWalletPlatforms();
        if (isMobileDevice) {
          if (isMobile2) {
            RouterCtrl.push("MobileConnecting");
            if (!CoreUtil.isAndroid() && CoreUtil.isTelegram()) {
              this.handleMobileLinking(wallet, "_blank");
            }
          } else if (isWeb) {
            RouterCtrl.push("WebConnecting");
          } else {
            RouterCtrl.push("InstallWallet");
          }
        } else if (isDesktop) {
          RouterCtrl.push("DesktopConnecting");
        } else if (isWeb) {
          RouterCtrl.push("WebConnecting");
        } else if (isMobile2) {
          RouterCtrl.push("MobileQrcodeConnecting");
        } else {
          RouterCtrl.push("InstallWallet");
        }
      }
    };
    styles$m = i4`.wcm-router{overflow:hidden;will-change:transform}.wcm-content{display:flex;flex-direction:column}`;
    __defProp$q = Object.defineProperty;
    __getOwnPropDesc$q = Object.getOwnPropertyDescriptor;
    __decorateClass$q = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$q(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$q(target, key, result);
      return result;
    };
    WcmModalRouter = class extends s7 {
      // -- lifecycle ---------------------------------------------------- //
      constructor() {
        super();
        this.view = RouterCtrl.state.view;
        this.prevView = RouterCtrl.state.view;
        this.unsubscribe = void 0;
        this.oldHeight = "0px";
        this.resizeObserver = void 0;
        this.unsubscribe = RouterCtrl.subscribe((routerState) => {
          if (this.view !== routerState.view) {
            this.onChangeRoute();
          }
        });
      }
      firstUpdated() {
        this.resizeObserver = new ResizeObserver(([conetnt]) => {
          const newHeight = `${conetnt.contentRect.height}px`;
          if (this.oldHeight !== "0px") {
            animate2(this.routerEl, { height: [this.oldHeight, newHeight] }, { duration: 0.2 });
          }
          this.oldHeight = newHeight;
        });
        this.resizeObserver.observe(this.contentEl);
      }
      disconnectedCallback() {
        var _a, _b;
        (_a = this.unsubscribe) == null ? void 0 : _a.call(this);
        (_b = this.resizeObserver) == null ? void 0 : _b.disconnect();
      }
      get routerEl() {
        return UiUtil.getShadowRootElement(this, ".wcm-router");
      }
      get contentEl() {
        return UiUtil.getShadowRootElement(this, ".wcm-content");
      }
      viewTemplate() {
        switch (this.view) {
          case "ConnectWallet":
            return x4`<wcm-connect-wallet-view></wcm-connect-wallet-view>`;
          case "DesktopConnecting":
            return x4`<wcm-desktop-connecting-view></wcm-desktop-connecting-view>`;
          case "MobileConnecting":
            return x4`<wcm-mobile-connecting-view></wcm-mobile-connecting-view>`;
          case "WebConnecting":
            return x4`<wcm-web-connecting-view></wcm-web-connecting-view>`;
          case "MobileQrcodeConnecting":
            return x4`<wcm-mobile-qr-connecting-view></wcm-mobile-qr-connecting-view>`;
          case "WalletExplorer":
            return x4`<wcm-wallet-explorer-view></wcm-wallet-explorer-view>`;
          case "Qrcode":
            return x4`<wcm-qrcode-view></wcm-qrcode-view>`;
          case "InstallWallet":
            return x4`<wcm-install-wallet-view></wcm-install-wallet-view>`;
          default:
            return x4`<div>Not Found</div>`;
        }
      }
      async onChangeRoute() {
        await animate2(
          this.routerEl,
          { opacity: [1, 0], scale: [1, 1.02] },
          { duration: 0.15, delay: 0.1 }
        ).finished;
        this.view = RouterCtrl.state.view;
        animate2(this.routerEl, { opacity: [0, 1], scale: [0.99, 1] }, { duration: 0.37, delay: 0.05 });
      }
      // -- render ------------------------------------------------------- //
      render() {
        return x4`<div class="wcm-router"><div class="wcm-content">${this.viewTemplate()}</div></div>`;
      }
    };
    WcmModalRouter.styles = [ThemeUtil.globalCss, styles$m];
    __decorateClass$q([
      t4()
    ], WcmModalRouter.prototype, "view", 2);
    __decorateClass$q([
      t4()
    ], WcmModalRouter.prototype, "prevView", 2);
    WcmModalRouter = __decorateClass$q([
      e6("wcm-modal-router")
    ], WcmModalRouter);
    styles$l = i4`div{height:36px;width:max-content;display:flex;justify-content:center;align-items:center;padding:9px 15px 11px;position:absolute;top:12px;box-shadow:0 6px 14px -6px rgba(10,16,31,.3),0 10px 32px -4px rgba(10,16,31,.15);z-index:2;left:50%;transform:translateX(-50%);pointer-events:none;backdrop-filter:blur(20px) saturate(1.8);-webkit-backdrop-filter:blur(20px) saturate(1.8);border-radius:var(--wcm-notification-border-radius);border:1px solid var(--wcm-color-overlay);background-color:var(--wcm-color-overlay)}svg{margin-right:5px}@-moz-document url-prefix(){div{background-color:var(--wcm-color-bg-3)}}.wcm-success path{fill:var(--wcm-accent-color)}.wcm-error path{fill:var(--wcm-error-color)}`;
    __defProp$p = Object.defineProperty;
    __getOwnPropDesc$p = Object.getOwnPropertyDescriptor;
    __decorateClass$p = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$p(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$p(target, key, result);
      return result;
    };
    WcmModalToast = class extends s7 {
      constructor() {
        super();
        this.open = false;
        this.unsubscribe = void 0;
        this.timeout = void 0;
        this.unsubscribe = ToastCtrl.subscribe((newState) => {
          if (newState.open) {
            this.open = true;
            this.timeout = setTimeout(() => ToastCtrl.closeToast(), 2200);
          } else {
            this.open = false;
            clearTimeout(this.timeout);
          }
        });
      }
      disconnectedCallback() {
        var _a;
        (_a = this.unsubscribe) == null ? void 0 : _a.call(this);
        clearTimeout(this.timeout);
        ToastCtrl.closeToast();
      }
      // -- render ------------------------------------------------------- //
      render() {
        const { message, variant } = ToastCtrl.state;
        const classes = {
          "wcm-success": variant === "success",
          "wcm-error": variant === "error"
        };
        return this.open ? x4`<div class="${o9(classes)}">${variant === "success" ? SvgUtil.CHECKMARK_ICON : null} ${variant === "error" ? SvgUtil.CROSS_ICON : null}<wcm-text variant="small-regular">${message}</wcm-text></div>` : null;
      }
    };
    WcmModalToast.styles = [ThemeUtil.globalCss, styles$l];
    __decorateClass$p([
      t4()
    ], WcmModalToast.prototype, "open", 2);
    WcmModalToast = __decorateClass$p([
      e6("wcm-modal-toast")
    ], WcmModalToast);
    CONNECTING_ERROR_MARGIN = 0.1;
    CIRCLE_SIZE_MODIFIER = 2.5;
    QRCODE_MATRIX_MARGIN = 7;
    QrCodeUtil = {
      generate(uri, size2, logoSize) {
        const dotColor = "#141414";
        const edgeColor = "#ffffff";
        const dots = [];
        const matrix = getMatrix(uri, "Q");
        const cellSize = size2 / matrix.length;
        const qrList = [
          { x: 0, y: 0 },
          { x: 1, y: 0 },
          { x: 0, y: 1 }
        ];
        qrList.forEach(({ x: x5, y: y7 }) => {
          const x1 = (matrix.length - QRCODE_MATRIX_MARGIN) * cellSize * x5;
          const y1 = (matrix.length - QRCODE_MATRIX_MARGIN) * cellSize * y7;
          const borderRadius = 0.45;
          for (let i8 = 0; i8 < qrList.length; i8 += 1) {
            const dotSize = cellSize * (QRCODE_MATRIX_MARGIN - i8 * 2);
            dots.push(
              b5`<rect fill="${i8 % 2 === 0 ? dotColor : edgeColor}" height="${dotSize}" rx="${dotSize * borderRadius}" ry="${dotSize * borderRadius}" width="${dotSize}" x="${x1 + cellSize * i8}" y="${y1 + cellSize * i8}">`
            );
          }
        });
        const clearArenaSize = Math.floor((logoSize + 25) / cellSize);
        const matrixMiddleStart = matrix.length / 2 - clearArenaSize / 2;
        const matrixMiddleEnd = matrix.length / 2 + clearArenaSize / 2 - 1;
        const circles = [];
        matrix.forEach((row, i8) => {
          row.forEach((_4, j3) => {
            if (matrix[i8][j3]) {
              if (!(i8 < QRCODE_MATRIX_MARGIN && j3 < QRCODE_MATRIX_MARGIN || i8 > matrix.length - (QRCODE_MATRIX_MARGIN + 1) && j3 < QRCODE_MATRIX_MARGIN || i8 < QRCODE_MATRIX_MARGIN && j3 > matrix.length - (QRCODE_MATRIX_MARGIN + 1))) {
                if (!(i8 > matrixMiddleStart && i8 < matrixMiddleEnd && j3 > matrixMiddleStart && j3 < matrixMiddleEnd)) {
                  const cx = i8 * cellSize + cellSize / 2;
                  const cy = j3 * cellSize + cellSize / 2;
                  circles.push([cx, cy]);
                }
              }
            }
          });
        });
        const circlesToConnect = {};
        circles.forEach(([cx, cy]) => {
          if (circlesToConnect[cx]) {
            circlesToConnect[cx].push(cy);
          } else {
            circlesToConnect[cx] = [cy];
          }
        });
        Object.entries(circlesToConnect).map(([cx, cys]) => {
          const newCys = cys.filter(
            (cy) => cys.every((otherCy) => !isAdjecentDots(cy, otherCy, cellSize))
          );
          return [Number(cx), newCys];
        }).forEach(([cx, cys]) => {
          cys.forEach((cy) => {
            dots.push(
              b5`<circle cx="${cx}" cy="${cy}" fill="${dotColor}" r="${cellSize / CIRCLE_SIZE_MODIFIER}">`
            );
          });
        });
        Object.entries(circlesToConnect).filter(([_4, cys]) => cys.length > 1).map(([cx, cys]) => {
          const newCys = cys.filter((cy) => cys.some((otherCy) => isAdjecentDots(cy, otherCy, cellSize)));
          return [Number(cx), newCys];
        }).map(([cx, cys]) => {
          cys.sort((a5, b6) => a5 < b6 ? -1 : 1);
          const groups = [];
          for (const cy of cys) {
            const group = groups.find(
              (item) => item.some((otherCy) => isAdjecentDots(cy, otherCy, cellSize))
            );
            if (group) {
              group.push(cy);
            } else {
              groups.push([cy]);
            }
          }
          return [cx, groups.map((item) => [item[0], item[item.length - 1]])];
        }).forEach(([cx, groups]) => {
          groups.forEach(([y1, y22]) => {
            dots.push(
              b5`<line x1="${cx}" x2="${cx}" y1="${y1}" y2="${y22}" stroke="${dotColor}" stroke-width="${cellSize / (CIRCLE_SIZE_MODIFIER / 2)}" stroke-linecap="round">`
            );
          });
        });
        return dots;
      }
    };
    styles$k = i4`@keyframes fadeIn{0%{opacity:0}100%{opacity:1}}div{position:relative;user-select:none;display:block;overflow:hidden;aspect-ratio:1/1;animation:fadeIn ease .2s}.wcm-dark{background-color:#fff;border-radius:var(--wcm-container-border-radius);padding:18px;box-shadow:0 2px 5px #000}svg:first-child,wcm-wallet-image{position:absolute;top:50%;left:50%;transform:translateY(-50%) translateX(-50%)}wcm-wallet-image{transform:translateY(-50%) translateX(-50%)}wcm-wallet-image{width:25%;height:25%;border-radius:var(--wcm-wallet-icon-border-radius)}svg:first-child{transform:translateY(-50%) translateX(-50%) scale(.9)}svg:first-child path:first-child{fill:var(--wcm-accent-color)}svg:first-child path:last-child{stroke:var(--wcm-color-overlay)}`;
    __defProp$o = Object.defineProperty;
    __getOwnPropDesc$o = Object.getOwnPropertyDescriptor;
    __decorateClass$o = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$o(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$o(target, key, result);
      return result;
    };
    WcmQrCode = class extends s7 {
      constructor() {
        super(...arguments);
        this.uri = "";
        this.size = 0;
        this.imageId = void 0;
        this.walletId = void 0;
        this.imageUrl = void 0;
      }
      // -- private ------------------------------------------------------ //
      svgTemplate() {
        const isLightMode = ThemeCtrl.state.themeMode === "light";
        const size2 = isLightMode ? this.size : this.size - 18 * 2;
        return b5`<svg height="${size2}" width="${size2}">${QrCodeUtil.generate(this.uri, size2, size2 / 4)}</svg>`;
      }
      // -- render ------------------------------------------------------- //
      render() {
        const classes = {
          "wcm-dark": ThemeCtrl.state.themeMode === "dark"
        };
        return x4`<div style="${`width: ${this.size}px`}" class="${o9(classes)}">${this.walletId || this.imageUrl ? x4`<wcm-wallet-image walletId="${l11(this.walletId)}" imageId="${l11(this.imageId)}" imageUrl="${l11(this.imageUrl)}"></wcm-wallet-image>` : SvgUtil.WALLET_CONNECT_ICON_COLORED} ${this.svgTemplate()}</div>`;
      }
    };
    WcmQrCode.styles = [ThemeUtil.globalCss, styles$k];
    __decorateClass$o([
      n9()
    ], WcmQrCode.prototype, "uri", 2);
    __decorateClass$o([
      n9({ type: Number })
    ], WcmQrCode.prototype, "size", 2);
    __decorateClass$o([
      n9()
    ], WcmQrCode.prototype, "imageId", 2);
    __decorateClass$o([
      n9()
    ], WcmQrCode.prototype, "walletId", 2);
    __decorateClass$o([
      n9()
    ], WcmQrCode.prototype, "imageUrl", 2);
    WcmQrCode = __decorateClass$o([
      e6("wcm-qrcode")
    ], WcmQrCode);
    styles$j = i4`:host{position:relative;height:28px;width:80%}input{width:100%;height:100%;line-height:28px!important;border-radius:var(--wcm-input-border-radius);font-style:normal;font-family:-apple-system,system-ui,BlinkMacSystemFont,'Segoe UI',Roboto,Ubuntu,'Helvetica Neue',sans-serif;font-feature-settings:'case' on;font-weight:500;font-size:16px;letter-spacing:-.03em;padding:0 10px 0 34px;transition:.2s all ease;color:var(--wcm-color-fg-1);background-color:var(--wcm-color-bg-3);box-shadow:inset 0 0 0 1px var(--wcm-color-overlay);caret-color:var(--wcm-accent-color)}input::placeholder{color:var(--wcm-color-fg-2)}svg{left:10px;top:4px;pointer-events:none;position:absolute;width:20px;height:20px}input:focus-within{box-shadow:inset 0 0 0 1px var(--wcm-accent-color)}path{fill:var(--wcm-color-fg-2)}`;
    __defProp$n = Object.defineProperty;
    __getOwnPropDesc$n = Object.getOwnPropertyDescriptor;
    __decorateClass$n = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$n(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$n(target, key, result);
      return result;
    };
    WcmSearchInput = class extends s7 {
      constructor() {
        super(...arguments);
        this.onChange = () => null;
      }
      // -- render ------------------------------------------------------- //
      render() {
        return x4`<input type="text" @input="${this.onChange}" placeholder="Search wallets"> ${SvgUtil.SEARCH_ICON}`;
      }
    };
    WcmSearchInput.styles = [ThemeUtil.globalCss, styles$j];
    __decorateClass$n([
      n9()
    ], WcmSearchInput.prototype, "onChange", 2);
    WcmSearchInput = __decorateClass$n([
      e6("wcm-search-input")
    ], WcmSearchInput);
    styles$i = i4`@keyframes rotate{100%{transform:rotate(360deg)}}@keyframes dash{0%{stroke-dasharray:1,150;stroke-dashoffset:0}50%{stroke-dasharray:90,150;stroke-dashoffset:-35}100%{stroke-dasharray:90,150;stroke-dashoffset:-124}}svg{animation:rotate 2s linear infinite;display:flex;justify-content:center;align-items:center}svg circle{stroke-linecap:round;animation:dash 1.5s ease infinite;stroke:var(--wcm-accent-color)}`;
    __defProp$m = Object.defineProperty;
    __getOwnPropDesc$m = Object.getOwnPropertyDescriptor;
    __decorateClass$m = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$m(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$m(target, key, result);
      return result;
    };
    WcmSpinner = class extends s7 {
      // -- render ------------------------------------------------------- //
      render() {
        return x4`<svg viewBox="0 0 50 50" width="24" height="24"><circle cx="25" cy="25" r="20" fill="none" stroke-width="4" stroke="#fff"/></svg>`;
      }
    };
    WcmSpinner.styles = [ThemeUtil.globalCss, styles$i];
    WcmSpinner = __decorateClass$m([
      e6("wcm-spinner")
    ], WcmSpinner);
    styles$h = i4`span{font-style:normal;font-family:var(--wcm-font-family);font-feature-settings:var(--wcm-font-feature-settings)}.wcm-xsmall-bold{font-family:var(--wcm-text-xsmall-bold-font-family);font-weight:var(--wcm-text-xsmall-bold-weight);font-size:var(--wcm-text-xsmall-bold-size);line-height:var(--wcm-text-xsmall-bold-line-height);letter-spacing:var(--wcm-text-xsmall-bold-letter-spacing);text-transform:var(--wcm-text-xsmall-bold-text-transform)}.wcm-xsmall-regular{font-family:var(--wcm-text-xsmall-regular-font-family);font-weight:var(--wcm-text-xsmall-regular-weight);font-size:var(--wcm-text-xsmall-regular-size);line-height:var(--wcm-text-xsmall-regular-line-height);letter-spacing:var(--wcm-text-xsmall-regular-letter-spacing);text-transform:var(--wcm-text-xsmall-regular-text-transform)}.wcm-small-thin{font-family:var(--wcm-text-small-thin-font-family);font-weight:var(--wcm-text-small-thin-weight);font-size:var(--wcm-text-small-thin-size);line-height:var(--wcm-text-small-thin-line-height);letter-spacing:var(--wcm-text-small-thin-letter-spacing);text-transform:var(--wcm-text-small-thin-text-transform)}.wcm-small-regular{font-family:var(--wcm-text-small-regular-font-family);font-weight:var(--wcm-text-small-regular-weight);font-size:var(--wcm-text-small-regular-size);line-height:var(--wcm-text-small-regular-line-height);letter-spacing:var(--wcm-text-small-regular-letter-spacing);text-transform:var(--wcm-text-small-regular-text-transform)}.wcm-medium-regular{font-family:var(--wcm-text-medium-regular-font-family);font-weight:var(--wcm-text-medium-regular-weight);font-size:var(--wcm-text-medium-regular-size);line-height:var(--wcm-text-medium-regular-line-height);letter-spacing:var(--wcm-text-medium-regular-letter-spacing);text-transform:var(--wcm-text-medium-regular-text-transform)}.wcm-big-bold{font-family:var(--wcm-text-big-bold-font-family);font-weight:var(--wcm-text-big-bold-weight);font-size:var(--wcm-text-big-bold-size);line-height:var(--wcm-text-big-bold-line-height);letter-spacing:var(--wcm-text-big-bold-letter-spacing);text-transform:var(--wcm-text-big-bold-text-transform)}:host(*){color:var(--wcm-color-fg-1)}.wcm-color-primary{color:var(--wcm-color-fg-1)}.wcm-color-secondary{color:var(--wcm-color-fg-2)}.wcm-color-tertiary{color:var(--wcm-color-fg-3)}.wcm-color-inverse{color:var(--wcm-accent-fill-color)}.wcm-color-accnt{color:var(--wcm-accent-color)}.wcm-color-error{color:var(--wcm-error-color)}`;
    __defProp$l = Object.defineProperty;
    __getOwnPropDesc$l = Object.getOwnPropertyDescriptor;
    __decorateClass$l = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$l(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$l(target, key, result);
      return result;
    };
    WcmText = class extends s7 {
      constructor() {
        super(...arguments);
        this.variant = "medium-regular";
        this.color = "primary";
      }
      // -- render ------------------------------------------------------- //
      render() {
        const classes = {
          "wcm-big-bold": this.variant === "big-bold",
          "wcm-medium-regular": this.variant === "medium-regular",
          "wcm-small-regular": this.variant === "small-regular",
          "wcm-small-thin": this.variant === "small-thin",
          "wcm-xsmall-regular": this.variant === "xsmall-regular",
          "wcm-xsmall-bold": this.variant === "xsmall-bold",
          "wcm-color-primary": this.color === "primary",
          "wcm-color-secondary": this.color === "secondary",
          "wcm-color-tertiary": this.color === "tertiary",
          "wcm-color-inverse": this.color === "inverse",
          "wcm-color-accnt": this.color === "accent",
          "wcm-color-error": this.color === "error"
        };
        return x4`<span><slot class="${o9(classes)}"></slot></span>`;
      }
    };
    WcmText.styles = [ThemeUtil.globalCss, styles$h];
    __decorateClass$l([
      n9()
    ], WcmText.prototype, "variant", 2);
    __decorateClass$l([
      n9()
    ], WcmText.prototype, "color", 2);
    WcmText = __decorateClass$l([
      e6("wcm-text")
    ], WcmText);
    styles$g = i4`button{width:100%;height:100%;border-radius:var(--wcm-button-hover-highlight-border-radius);display:flex;align-items:flex-start}button:active{background-color:var(--wcm-color-overlay)}@media(hover:hover){button:hover{background-color:var(--wcm-color-overlay)}}button>div{width:80px;padding:5px 0;display:flex;flex-direction:column;align-items:center}wcm-text{width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center}wcm-wallet-image{height:60px;width:60px;transition:all .2s ease;border-radius:var(--wcm-wallet-icon-border-radius);margin-bottom:5px}.wcm-sublabel{margin-top:2px}`;
    __defProp$k = Object.defineProperty;
    __getOwnPropDesc$k = Object.getOwnPropertyDescriptor;
    __decorateClass$k = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$k(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$k(target, key, result);
      return result;
    };
    WcmWalletButton = class extends s7 {
      constructor() {
        super(...arguments);
        this.onClick = () => null;
        this.name = "";
        this.walletId = "";
        this.label = void 0;
        this.imageId = void 0;
        this.installed = false;
        this.recent = false;
      }
      // -- private ------------------------------------------------------ //
      sublabelTemplate() {
        if (this.recent) {
          return x4`<wcm-text class="wcm-sublabel" variant="xsmall-bold" color="tertiary">RECENT</wcm-text>`;
        } else if (this.installed) {
          return x4`<wcm-text class="wcm-sublabel" variant="xsmall-bold" color="tertiary">INSTALLED</wcm-text>`;
        }
        return null;
      }
      handleClick() {
        EventsCtrl.click({ name: "WALLET_BUTTON", walletId: this.walletId });
        this.onClick();
      }
      // -- render ------------------------------------------------------- //
      render() {
        var _a;
        return x4`<button @click="${this.handleClick.bind(this)}"><div><wcm-wallet-image walletId="${this.walletId}" imageId="${l11(this.imageId)}"></wcm-wallet-image><wcm-text variant="xsmall-regular">${(_a = this.label) != null ? _a : UiUtil.getWalletName(this.name, true)}</wcm-text>${this.sublabelTemplate()}</div></button>`;
      }
    };
    WcmWalletButton.styles = [ThemeUtil.globalCss, styles$g];
    __decorateClass$k([
      n9()
    ], WcmWalletButton.prototype, "onClick", 2);
    __decorateClass$k([
      n9()
    ], WcmWalletButton.prototype, "name", 2);
    __decorateClass$k([
      n9()
    ], WcmWalletButton.prototype, "walletId", 2);
    __decorateClass$k([
      n9()
    ], WcmWalletButton.prototype, "label", 2);
    __decorateClass$k([
      n9()
    ], WcmWalletButton.prototype, "imageId", 2);
    __decorateClass$k([
      n9({ type: Boolean })
    ], WcmWalletButton.prototype, "installed", 2);
    __decorateClass$k([
      n9({ type: Boolean })
    ], WcmWalletButton.prototype, "recent", 2);
    WcmWalletButton = __decorateClass$k([
      e6("wcm-wallet-button")
    ], WcmWalletButton);
    styles$f = i4`:host{display:block}div{overflow:hidden;position:relative;border-radius:inherit;width:100%;height:100%;background-color:var(--wcm-color-overlay)}svg{position:relative;width:100%;height:100%}div::after{content:'';position:absolute;top:0;bottom:0;left:0;right:0;border-radius:inherit;border:1px solid var(--wcm-color-overlay)}div img{width:100%;height:100%;object-fit:cover;object-position:center}#wallet-placeholder-fill{fill:var(--wcm-color-bg-3)}#wallet-placeholder-dash{stroke:var(--wcm-color-overlay)}`;
    __defProp$j = Object.defineProperty;
    __getOwnPropDesc$j = Object.getOwnPropertyDescriptor;
    __decorateClass$j = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$j(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$j(target, key, result);
      return result;
    };
    WcmWalletImage = class extends s7 {
      constructor() {
        super(...arguments);
        this.walletId = "";
        this.imageId = void 0;
        this.imageUrl = void 0;
      }
      // -- render ------------------------------------------------------- //
      render() {
        var _a;
        const src2 = ((_a = this.imageUrl) == null ? void 0 : _a.length) ? this.imageUrl : UiUtil.getWalletIcon({ id: this.walletId, image_id: this.imageId });
        return x4`${src2.length ? x4`<div><img crossorigin="anonymous" src="${src2}" alt="${this.id}"></div>` : SvgUtil.WALLET_PLACEHOLDER}`;
      }
    };
    WcmWalletImage.styles = [ThemeUtil.globalCss, styles$f];
    __decorateClass$j([
      n9()
    ], WcmWalletImage.prototype, "walletId", 2);
    __decorateClass$j([
      n9()
    ], WcmWalletImage.prototype, "imageId", 2);
    __decorateClass$j([
      n9()
    ], WcmWalletImage.prototype, "imageUrl", 2);
    WcmWalletImage = __decorateClass$j([
      e6("wcm-wallet-image")
    ], WcmWalletImage);
    __defProp$i = Object.defineProperty;
    __getOwnPropDesc$i = Object.getOwnPropertyDescriptor;
    __decorateClass$i = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$i(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$i(target, key, result);
      return result;
    };
    WcmExplorerContext = class extends s7 {
      // -- lifecycle ---------------------------------------------------- //
      constructor() {
        super();
        this.preload = true;
        this.preloadData();
      }
      // -- private ------------------------------------------------------ //
      async loadImages(images) {
        try {
          if (images == null ? void 0 : images.length) {
            await Promise.all(images.map(async (url) => UiUtil.preloadImage(url)));
          }
        } catch (e10) {
          console.info("Unsuccessful attempt at preloading some images", images);
        }
      }
      async preloadListings() {
        if (ConfigCtrl.state.enableExplorer) {
          try {
            await Promise.race([
              ExplorerCtrl.getRecomendedWallets(),
              new Promise((r) => setTimeout(r, 3500))
            ]);
          } catch (e) {}
          OptionsCtrl.setIsDataLoaded(true);
          const { recomendedWallets } = ExplorerCtrl.state;
          const walletImgs = recomendedWallets.map((wallet) => UiUtil.getWalletIcon(wallet));
          await this.loadImages(walletImgs);
        } else {
          OptionsCtrl.setIsDataLoaded(true);
        }
      }
      async preloadCustomImages() {
        const images = UiUtil.getCustomImageUrls();
        await this.loadImages(images);
      }
      async preloadData() {
        try {
          if (this.preload) {
            this.preload = false;
            await Promise.all([this.preloadListings(), this.preloadCustomImages()]);
          }
        } catch (err) {
          console.error(err);
          ToastCtrl.openToast("Failed preloading", "error");
        }
      }
    };
    __decorateClass$i([
      t4()
    ], WcmExplorerContext.prototype, "preload", 2);
    WcmExplorerContext = __decorateClass$i([
      e6("wcm-explorer-context")
    ], WcmExplorerContext);
    __defProp$h = Object.defineProperty;
    __getOwnPropDesc$h = Object.getOwnPropertyDescriptor;
    __decorateClass$h = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$h(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$h(target, key, result);
      return result;
    };
    WcmThemeContext = class extends s7 {
      // -- lifecycle ---------------------------------------------------- //
      constructor() {
        super();
        this.unsubscribeTheme = void 0;
        ThemeUtil.setTheme();
        this.unsubscribeTheme = ThemeCtrl.subscribe(ThemeUtil.setTheme);
      }
      disconnectedCallback() {
        var _a;
        (_a = this.unsubscribeTheme) == null ? void 0 : _a.call(this);
      }
    };
    WcmThemeContext = __decorateClass$h([
      e6("wcm-theme-context")
    ], WcmThemeContext);
    styles$e = i4`@keyframes scroll{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(calc(-70px * 9),0,0)}}.wcm-slider{position:relative;overflow-x:hidden;padding:10px 0;margin:0 -20px;width:calc(100% + 40px)}.wcm-track{display:flex;width:calc(70px * 18);animation:scroll 20s linear infinite;opacity:.7}.wcm-track svg{margin:0 5px}wcm-wallet-image{width:60px;height:60px;margin:0 5px;border-radius:var(--wcm-wallet-icon-border-radius)}.wcm-grid{display:grid;grid-template-columns:repeat(4,80px);justify-content:space-between}.wcm-title{display:flex;align-items:center;margin-bottom:10px}.wcm-title svg{margin-right:6px}.wcm-title path{fill:var(--wcm-accent-color)}wcm-modal-footer .wcm-title{padding:0 10px}wcm-button-big{position:absolute;top:50%;left:50%;transform:translateY(-50%) translateX(-50%);filter:drop-shadow(0 0 17px var(--wcm-color-bg-1))}wcm-info-footer{flex-direction:column;align-items:center;display:flex;width:100%;padding:5px 0}wcm-info-footer wcm-text{text-align:center;margin-bottom:15px}#wallet-placeholder-fill{fill:var(--wcm-color-bg-3)}#wallet-placeholder-dash{stroke:var(--wcm-color-overlay)}`;
    __defProp$g = Object.defineProperty;
    __getOwnPropDesc$g = Object.getOwnPropertyDescriptor;
    __decorateClass$g = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$g(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$g(target, key, result);
      return result;
    };
    WcmAndroidWalletSelection = class extends s7 {
      // -- private ------------------------------------------------------ //
      onGoToQrcode() {
        RouterCtrl.push("Qrcode");
      }
      // -- render ------------------------------------------------------- //
      render() {
        const { recomendedWallets } = ExplorerCtrl.state;
        const wallets = [...recomendedWallets, ...recomendedWallets];
        const recomendedCount = CoreUtil.RECOMMENDED_WALLET_AMOUNT * 2;
        return x4`<wcm-modal-header title="Connect your wallet" .onAction="${this.onGoToQrcode}" .actionIcon="${SvgUtil.QRCODE_ICON}"></wcm-modal-header><wcm-modal-content><div class="wcm-title">${SvgUtil.MOBILE_ICON}<wcm-text variant="small-regular" color="accent">WalletConnect</wcm-text></div><div class="wcm-slider"><div class="wcm-track">${[...Array(recomendedCount)].map((_4, index) => {
          const wallet = wallets[index % wallets.length];
          return wallet ? x4`<wcm-wallet-image walletId="${wallet.id}" imageId="${wallet.image_id}"></wcm-wallet-image>` : SvgUtil.WALLET_PLACEHOLDER;
        })}</div><wcm-button-big @click="${UiUtil.handleAndroidLinking}"><wcm-text variant="medium-regular" color="inverse">Select Wallet</wcm-text></wcm-button-big></div></wcm-modal-content><wcm-info-footer><wcm-text color="secondary" variant="small-thin">Choose WalletConnect to see supported apps on your device</wcm-text></wcm-info-footer>`;
      }
    };
    WcmAndroidWalletSelection.styles = [ThemeUtil.globalCss, styles$e];
    WcmAndroidWalletSelection = __decorateClass$g([
      e6("wcm-android-wallet-selection")
    ], WcmAndroidWalletSelection);
    styles$d = i4`@keyframes loading{to{stroke-dashoffset:0}}@keyframes shake{10%,90%{transform:translate3d(-1px,0,0)}20%,80%{transform:translate3d(1px,0,0)}30%,50%,70%{transform:translate3d(-2px,0,0)}40%,60%{transform:translate3d(2px,0,0)}}:host{display:flex;flex-direction:column;align-items:center}div{position:relative;width:110px;height:110px;display:flex;justify-content:center;align-items:center;margin:40px 0 20px 0;transform:translate3d(0,0,0)}svg{position:absolute;width:110px;height:110px;fill:none;stroke:transparent;stroke-linecap:round;stroke-width:2px;top:0;left:0}use{stroke:var(--wcm-accent-color);animation:loading 1s linear infinite}wcm-wallet-image{border-radius:var(--wcm-wallet-icon-large-border-radius);width:90px;height:90px}wcm-text{margin-bottom:40px}.wcm-error svg{stroke:var(--wcm-error-color)}.wcm-error use{display:none}.wcm-error{animation:shake .4s cubic-bezier(.36,.07,.19,.97) both}.wcm-stale svg,.wcm-stale use{display:none}`;
    __defProp$f = Object.defineProperty;
    __getOwnPropDesc$f = Object.getOwnPropertyDescriptor;
    __decorateClass$f = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$f(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$f(target, key, result);
      return result;
    };
    WcmConnectorWaiting = class extends s7 {
      constructor() {
        super(...arguments);
        this.walletId = void 0;
        this.imageId = void 0;
        this.isError = false;
        this.isStale = false;
        this.label = "";
      }
      // -- private ------------------------------------------------------ //
      svgLoaderTemplate() {
        var _a, _b;
        const ICON_SIZE = 88;
        const DH_ARRAY = 317;
        const DH_OFFSET = 425;
        const radius = (_b = (_a = ThemeCtrl.state.themeVariables) == null ? void 0 : _a["--wcm-wallet-icon-large-border-radius"]) != null ? _b : ThemeUtil.getPreset("--wcm-wallet-icon-large-border-radius");
        let numRadius = 0;
        if (radius.includes("%")) {
          numRadius = ICON_SIZE / 100 * parseInt(radius, 10);
        } else {
          numRadius = parseInt(radius, 10);
        }
        numRadius *= 1.17;
        const dashArray = DH_ARRAY - numRadius * 1.57;
        const dashOffset = DH_OFFSET - numRadius * 1.8;
        return x4`<svg viewBox="0 0 110 110" width="110" height="110"><rect id="wcm-loader" x="2" y="2" width="106" height="106" rx="${numRadius}"/><use xlink:href="#wcm-loader" stroke-dasharray="106 ${dashArray}" stroke-dashoffset="${dashOffset}"></use></svg>`;
      }
      // -- render ------------------------------------------------------- //
      render() {
        const classes = {
          "wcm-error": this.isError,
          "wcm-stale": this.isStale
        };
        return x4`<div class="${o9(classes)}">${this.svgLoaderTemplate()}<wcm-wallet-image walletId="${l11(this.walletId)}" imageId="${l11(this.imageId)}"></wcm-wallet-image></div><wcm-text variant="medium-regular" color="${this.isError ? "error" : "primary"}">${this.isError ? "Connection declined" : this.label}</wcm-text>`;
      }
    };
    WcmConnectorWaiting.styles = [ThemeUtil.globalCss, styles$d];
    __decorateClass$f([
      n9()
    ], WcmConnectorWaiting.prototype, "walletId", 2);
    __decorateClass$f([
      n9()
    ], WcmConnectorWaiting.prototype, "imageId", 2);
    __decorateClass$f([
      n9({ type: Boolean })
    ], WcmConnectorWaiting.prototype, "isError", 2);
    __decorateClass$f([
      n9({ type: Boolean })
    ], WcmConnectorWaiting.prototype, "isStale", 2);
    __decorateClass$f([
      n9()
    ], WcmConnectorWaiting.prototype, "label", 2);
    WcmConnectorWaiting = __decorateClass$f([
      e6("wcm-connector-waiting")
    ], WcmConnectorWaiting);
    DataUtil = {
      manualWallets() {
        var _a, _b;
        const { mobileWallets, desktopWallets } = ConfigCtrl.state;
        const recentWalletId = (_a = DataUtil.recentWallet()) == null ? void 0 : _a.id;
        const platformWallets = CoreUtil.isMobile() ? mobileWallets : desktopWallets;
        const wallets = platformWallets == null ? void 0 : platformWallets.filter((wallet) => recentWalletId !== wallet.id);
        return (_b = CoreUtil.isMobile() ? wallets == null ? void 0 : wallets.map(({ id, name: name2, links }) => ({ id, name: name2, mobile: links, links })) : wallets == null ? void 0 : wallets.map(({ id, name: name2, links }) => ({ id, name: name2, desktop: links, links }))) != null ? _b : [];
      },
      recentWallet() {
        return UiUtil.getRecentWallet();
      },
      recomendedWallets(skipRecent = false) {
        var _a;
        const recentWalletId = skipRecent ? void 0 : (_a = DataUtil.recentWallet()) == null ? void 0 : _a.id;
        const { recomendedWallets } = ExplorerCtrl.state;
        const wallets = recomendedWallets.filter((wallet) => recentWalletId !== wallet.id);
        return wallets;
      }
    };
    TemplateUtil = {
      onConnecting(data2) {
        UiUtil.goToConnectingView(data2);
      },
      manualWalletsTemplate() {
        const wallets = DataUtil.manualWallets();
        return wallets.map(
          (wallet) => x4`<wcm-wallet-button walletId="${wallet.id}" name="${wallet.name}" .onClick="${() => this.onConnecting(wallet)}"></wcm-wallet-button>`
        );
      },
      recomendedWalletsTemplate(skipRecent = false) {
        const wallets = DataUtil.recomendedWallets(skipRecent);
        return wallets.map(
          (wallet) => x4`<wcm-wallet-button name="${wallet.name}" walletId="${wallet.id}" imageId="${wallet.image_id}" .onClick="${() => this.onConnecting(wallet)}"></wcm-wallet-button>`
        );
      },
      recentWalletTemplate() {
        const wallet = DataUtil.recentWallet();
        if (!wallet) {
          return void 0;
        }
        return x4`<wcm-wallet-button name="${wallet.name}" walletId="${wallet.id}" imageId="${l11(wallet.image_id)}" .recent="${true}" .onClick="${() => this.onConnecting(wallet)}"></wcm-wallet-button>`;
      }
    };
    styles$c = i4`.wcm-grid{display:grid;grid-template-columns:repeat(4,80px);justify-content:space-between}.wcm-desktop-title,.wcm-mobile-title{display:flex;align-items:center}.wcm-mobile-title{justify-content:space-between;margin-bottom:20px;margin-top:-10px}.wcm-desktop-title{margin-bottom:10px;padding:0 10px}.wcm-subtitle{display:flex;align-items:center}.wcm-subtitle:last-child path{fill:var(--wcm-color-fg-3)}.wcm-desktop-title svg,.wcm-mobile-title svg{margin-right:6px}.wcm-desktop-title path,.wcm-mobile-title path{fill:var(--wcm-accent-color)}`;
    __defProp$e = Object.defineProperty;
    __getOwnPropDesc$e = Object.getOwnPropertyDescriptor;
    __decorateClass$e = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$e(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$e(target, key, result);
      return result;
    };
    WcmDesktopWalletSelection = class extends s7 {
      // -- render ------------------------------------------------------- //
      render() {
        const { explorerExcludedWalletIds, enableExplorer } = ConfigCtrl.state;
        const isExplorerWallets = explorerExcludedWalletIds !== "ALL" && enableExplorer;
        const manualTemplate = TemplateUtil.manualWalletsTemplate();
        const recomendedTemplate = TemplateUtil.recomendedWalletsTemplate();
        const recentTemplate = TemplateUtil.recentWalletTemplate();
        let templates = [recentTemplate, ...manualTemplate, ...recomendedTemplate];
        templates = templates.filter(Boolean);
        const isViewAll = templates.length > 4 || isExplorerWallets;
        let wallets = [];
        if (isViewAll) {
          wallets = templates.slice(0, 3);
        } else {
          wallets = templates;
        }
        const isWallets = Boolean(wallets.length);
        return x4`<wcm-modal-header .border="${true}" title="Connect your wallet" .onAction="${UiUtil.handleUriCopy}" .actionIcon="${SvgUtil.COPY_ICON}"></wcm-modal-header><wcm-modal-content><div class="wcm-mobile-title"><div class="wcm-subtitle">${SvgUtil.MOBILE_ICON}<wcm-text variant="small-regular" color="accent">Mobile</wcm-text></div><div class="wcm-subtitle">${SvgUtil.SCAN_ICON}<wcm-text variant="small-regular" color="secondary">Scan with your wallet</wcm-text></div></div><wcm-walletconnect-qr></wcm-walletconnect-qr></wcm-modal-content>${isWallets ? x4`<wcm-modal-footer><div class="wcm-desktop-title">${SvgUtil.DESKTOP_ICON}<wcm-text variant="small-regular" color="accent">Desktop</wcm-text></div><div class="wcm-grid">${wallets} ${isViewAll ? x4`<wcm-view-all-wallets-button></wcm-view-all-wallets-button>` : null}</div></wcm-modal-footer>` : null}`;
      }
    };
    WcmDesktopWalletSelection.styles = [ThemeUtil.globalCss, styles$c];
    WcmDesktopWalletSelection = __decorateClass$e([
      e6("wcm-desktop-wallet-selection")
    ], WcmDesktopWalletSelection);
    styles$b = i4`div{background-color:var(--wcm-color-bg-2);padding:10px 20px 15px 20px;border-top:1px solid var(--wcm-color-bg-3);text-align:center}a{color:var(--wcm-accent-color);text-decoration:none;transition:opacity .2s ease-in-out;display:inline}a:active{opacity:.8}@media(hover:hover){a:hover{opacity:.8}}`;
    __defProp$d = Object.defineProperty;
    __getOwnPropDesc$d = Object.getOwnPropertyDescriptor;
    __decorateClass$d = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$d(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$d(target, key, result);
      return result;
    };
    WcmLegalNotice = class extends s7 {
      // -- render ------------------------------------------------------- //
      render() {
        const { termsOfServiceUrl, privacyPolicyUrl } = ConfigCtrl.state;
        const isLegal = termsOfServiceUrl != null ? termsOfServiceUrl : privacyPolicyUrl;
        if (!isLegal) {
          return null;
        }
        return x4`<div><wcm-text variant="small-regular" color="secondary">By connecting your wallet to this app, you agree to the app's ${termsOfServiceUrl ? x4`<a href="${termsOfServiceUrl}" target="_blank" rel="noopener noreferrer">Terms of Service</a>` : null} ${termsOfServiceUrl && privacyPolicyUrl ? "and" : null} ${privacyPolicyUrl ? x4`<a href="${privacyPolicyUrl}" target="_blank" rel="noopener noreferrer">Privacy Policy</a>` : null}</wcm-text></div>`;
      }
    };
    WcmLegalNotice.styles = [ThemeUtil.globalCss, styles$b];
    WcmLegalNotice = __decorateClass$d([
      e6("wcm-legal-notice")
    ], WcmLegalNotice);
    styles$a = i4`div{display:grid;grid-template-columns:repeat(4,80px);margin:0 -10px;justify-content:space-between;row-gap:10px}`;
    __defProp$c = Object.defineProperty;
    __getOwnPropDesc$c = Object.getOwnPropertyDescriptor;
    __decorateClass$c = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$c(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$c(target, key, result);
      return result;
    };
    WcmMobileWalletSelection = class extends s7 {
      // -- private ------------------------------------------------------ //
      onQrcode() {
        RouterCtrl.push("Qrcode");
      }
      // -- render ------------------------------------------------------- //
      render() {
        const { explorerExcludedWalletIds, enableExplorer } = ConfigCtrl.state;
        const isExplorerWallets = explorerExcludedWalletIds !== "ALL" && enableExplorer;
        const manualTemplate = TemplateUtil.manualWalletsTemplate();
        const recomendedTemplate = TemplateUtil.recomendedWalletsTemplate();
        const recentTemplate = TemplateUtil.recentWalletTemplate();
        let templates = [recentTemplate, ...manualTemplate, ...recomendedTemplate];
        templates = templates.filter(Boolean);
        const isViewAll = templates.length > 8 || isExplorerWallets;
        let wallets = [];
        if (isViewAll) {
          wallets = templates.slice(0, 7);
        } else {
          wallets = templates;
        }
        const isWallets = Boolean(wallets.length);
        return x4`<wcm-modal-header title="Connect your wallet" .onAction="${this.onQrcode}" .actionIcon="${SvgUtil.QRCODE_ICON}"></wcm-modal-header>${isWallets ? x4`<wcm-modal-content><div>${wallets} ${isViewAll ? x4`<wcm-view-all-wallets-button></wcm-view-all-wallets-button>` : null}</div></wcm-modal-content>` : null}`;
      }
    };
    WcmMobileWalletSelection.styles = [ThemeUtil.globalCss, styles$a];
    WcmMobileWalletSelection = __decorateClass$c([
      e6("wcm-mobile-wallet-selection")
    ], WcmMobileWalletSelection);
    styles$9 = i4`:host{all:initial}.wcm-overlay{top:0;bottom:0;left:0;right:0;position:fixed;z-index:var(--wcm-z-index);overflow:hidden;display:flex;justify-content:center;align-items:center;opacity:0;pointer-events:none;background-color:var(--wcm-overlay-background-color);backdrop-filter:var(--wcm-overlay-backdrop-filter)}@media(max-height:720px) and (orientation:landscape){.wcm-overlay{overflow:scroll;align-items:flex-start;padding:20px 0}}.wcm-active{pointer-events:auto;opacity:1}.wcm-container{position:relative;max-width:360px;width:100%;outline:0;border-radius:var(--wcm-background-border-radius) var(--wcm-background-border-radius) var(--wcm-container-border-radius) var(--wcm-container-border-radius);border:1px solid var(--wcm-color-overlay);overflow:hidden}.wcm-card{width:100%;position:relative;border-radius:var(--wcm-container-border-radius);overflow:hidden;box-shadow:0 6px 14px -6px rgba(10,16,31,.12),0 10px 32px -4px rgba(10,16,31,.1),0 0 0 1px var(--wcm-color-overlay);background-color:var(--wcm-color-bg-1);color:var(--wcm-color-fg-1)}@media(max-width:600px){.wcm-container{max-width:440px;border-radius:var(--wcm-background-border-radius) var(--wcm-background-border-radius) 0 0}.wcm-card{border-radius:var(--wcm-container-border-radius) var(--wcm-container-border-radius) 0 0}.wcm-overlay{align-items:flex-end}}@media(max-width:440px){.wcm-container{border:0}}`;
    __defProp$b = Object.defineProperty;
    __getOwnPropDesc$b = Object.getOwnPropertyDescriptor;
    __decorateClass$b = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$b(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$b(target, key, result);
      return result;
    };
    WcmModal = class extends s7 {
      // -- lifecycle ---------------------------------------------------- //
      constructor() {
        super();
        this.open = false;
        this.active = false;
        this.unsubscribeModal = void 0;
        this.abortController = void 0;
        this.unsubscribeModal = ModalCtrl.subscribe((modalState) => {
          if (modalState.open) {
            this.onOpenModalEvent();
          } else {
            this.onCloseModalEvent();
          }
        });
      }
      disconnectedCallback() {
        const drop = this.unsubscribeModal;
        this._totumDrop = setTimeout(() => { try { drop == null ? void 0 : drop.call(this); } catch (e10) { /* подписка уже снята */ } }, 0);
        try { super.disconnectedCallback(); } catch (e10) { /* базовый класс без отключения */ }
      }
      connectedCallback() {
        clearTimeout(this._totumDrop);
        try { super.connectedCallback(); } catch (e10) { /* уже подключён */ }
      }
      get overlayEl() {
        return UiUtil.getShadowRootElement(this, ".wcm-overlay");
      }
      get containerEl() {
        return UiUtil.getShadowRootElement(this, ".wcm-container");
      }
      toggleBodyScroll(enabled) {
        const body = document.querySelector("body");
        if (body) {
          if (enabled) {
            const wcmStyles = document.getElementById("wcm-styles");
            wcmStyles == null ? void 0 : wcmStyles.remove();
          } else {
            document.head.insertAdjacentHTML(
              "beforeend",
              `<style id="wcm-styles">html,body{touch-action:none;overflow:hidden;overscroll-behavior:contain;}</style>`
            );
          }
        }
      }
      onCloseModal(event) {
        if (event.target === event.currentTarget) {
          ModalCtrl.close();
        }
      }
      onOpenModalEvent() {
        this.toggleBodyScroll(false);
        this.open = true;
        this.active = true;
        try { this.addKeyboardEvents(); } catch (e10) { /* фокус не обязателен */ }
        setTimeout(() => {
          const overlay = this.overlayEl;
          if (overlay) overlay.style.opacity = "1";
        }, 0);
      }
      async onCloseModalEvent() {
        this.toggleBodyScroll(true);
        this.removeKeyboardEvents();
        const animation = UiUtil.isMobileAnimation() ? { y: ["0vh", "50vh"] } : { scale: [1, 0.98] };
        const duration = 0.2;
        await Promise.all([
          animate2(this.overlayEl, { opacity: [1, 0] }, { duration }).finished,
          animate2(this.containerEl, animation, { duration }).finished
        ]);
        this.containerEl.removeAttribute("style");
        this.active = false;
        this.open = false;
      }
      addKeyboardEvents() {
        this.abortController = new AbortController();
        window.addEventListener(
          "keydown",
          (event) => {
            var _a;
            if (event.key === "Escape") {
              ModalCtrl.close();
            } else if (event.key === "Tab") {
              if (!((_a = event.target) == null ? void 0 : _a.tagName.includes("wcm-"))) {
                this.containerEl.focus();
              }
            }
          },
          this.abortController
        );
        this.containerEl.focus();
      }
      removeKeyboardEvents() {
        var _a;
        (_a = this.abortController) == null ? void 0 : _a.abort();
        this.abortController = void 0;
      }
      // -- render ------------------------------------------------------- //
      render() {
        const classes = {
          "wcm-overlay": true,
          "wcm-active": this.active
        };
        return x4`<wcm-explorer-context></wcm-explorer-context><wcm-theme-context></wcm-theme-context><div id="wcm-modal" class="${o9(classes)}" @click="${this.onCloseModal}" role="alertdialog" aria-modal="true"><div class="wcm-container" tabindex="0">${this.open ? x4`<wcm-modal-backcard></wcm-modal-backcard><div class="wcm-card"><wcm-modal-router></wcm-modal-router><wcm-modal-toast></wcm-modal-toast></div>` : null}</div></div>`;
      }
    };
    WcmModal.styles = [ThemeUtil.globalCss, styles$9];
    __decorateClass$b([
      t4()
    ], WcmModal.prototype, "open", 2);
    __decorateClass$b([
      t4()
    ], WcmModal.prototype, "active", 2);
    WcmModal = __decorateClass$b([
      e6("wcm-modal")
    ], WcmModal);
    styles$8 = i4`div{display:flex;margin-top:15px}slot{display:inline-block;margin:0 5px}wcm-button{margin:0 5px}`;
    __defProp$a = Object.defineProperty;
    __getOwnPropDesc$a = Object.getOwnPropertyDescriptor;
    __decorateClass$a = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$a(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$a(target, key, result);
      return result;
    };
    WcmPlatformSelection = class extends s7 {
      constructor() {
        super(...arguments);
        this.isMobile = false;
        this.isDesktop = false;
        this.isWeb = false;
        this.isRetry = false;
      }
      // -- private ------------------------------------------------------ //
      onMobile() {
        const isMobile2 = CoreUtil.isMobile();
        if (isMobile2) {
          RouterCtrl.replace("MobileConnecting");
        } else {
          RouterCtrl.replace("MobileQrcodeConnecting");
        }
      }
      onDesktop() {
        RouterCtrl.replace("DesktopConnecting");
      }
      onWeb() {
        RouterCtrl.replace("WebConnecting");
      }
      // -- render ------------------------------------------------------- //
      render() {
        return x4`<div>${this.isRetry ? x4`<slot></slot>` : null} ${this.isMobile ? x4`<wcm-button .onClick="${this.onMobile}" .iconLeft="${SvgUtil.MOBILE_ICON}" variant="outline">Mobile</wcm-button>` : null} ${this.isDesktop ? x4`<wcm-button .onClick="${this.onDesktop}" .iconLeft="${SvgUtil.DESKTOP_ICON}" variant="outline">Desktop</wcm-button>` : null} ${this.isWeb ? x4`<wcm-button .onClick="${this.onWeb}" .iconLeft="${SvgUtil.GLOBE_ICON}" variant="outline">Web</wcm-button>` : null}</div>`;
      }
    };
    WcmPlatformSelection.styles = [ThemeUtil.globalCss, styles$8];
    __decorateClass$a([
      n9({ type: Boolean })
    ], WcmPlatformSelection.prototype, "isMobile", 2);
    __decorateClass$a([
      n9({ type: Boolean })
    ], WcmPlatformSelection.prototype, "isDesktop", 2);
    __decorateClass$a([
      n9({ type: Boolean })
    ], WcmPlatformSelection.prototype, "isWeb", 2);
    __decorateClass$a([
      n9({ type: Boolean })
    ], WcmPlatformSelection.prototype, "isRetry", 2);
    WcmPlatformSelection = __decorateClass$a([
      e6("wcm-platform-selection")
    ], WcmPlatformSelection);
    styles$7 = i4`button{display:flex;flex-direction:column;padding:5px 10px;border-radius:var(--wcm-button-hover-highlight-border-radius);height:100%;justify-content:flex-start}.wcm-icons{width:60px;height:60px;display:flex;flex-wrap:wrap;padding:7px;border-radius:var(--wcm-wallet-icon-border-radius);justify-content:space-between;align-items:center;margin-bottom:5px;background-color:var(--wcm-color-bg-2);box-shadow:inset 0 0 0 1px var(--wcm-color-overlay)}button:active{background-color:var(--wcm-color-overlay)}@media(hover:hover){button:hover{background-color:var(--wcm-color-overlay)}}.wcm-icons img{width:21px;height:21px;object-fit:cover;object-position:center;border-radius:calc(var(--wcm-wallet-icon-border-radius)/ 2);border:1px solid var(--wcm-color-overlay)}.wcm-icons svg{width:21px;height:21px}.wcm-icons img:nth-child(1),.wcm-icons img:nth-child(2),.wcm-icons svg:nth-child(1),.wcm-icons svg:nth-child(2){margin-bottom:4px}wcm-text{width:100%;text-align:center}#wallet-placeholder-fill{fill:var(--wcm-color-bg-3)}#wallet-placeholder-dash{stroke:var(--wcm-color-overlay)}`;
    __defProp$9 = Object.defineProperty;
    __getOwnPropDesc$9 = Object.getOwnPropertyDescriptor;
    __decorateClass$9 = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$9(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$9(target, key, result);
      return result;
    };
    WcmViewAllWalletsButton = class extends s7 {
      // -- render ------------------------------------------------------- //
      onClick() {
        RouterCtrl.push("WalletExplorer");
      }
      // -- render ------------------------------------------------------- //
      render() {
        const { recomendedWallets } = ExplorerCtrl.state;
        const manualWallets = DataUtil.manualWallets();
        const reversedWallets = [...recomendedWallets, ...manualWallets].reverse().slice(0, 4);
        return x4`<button @click="${this.onClick}"><div class="wcm-icons">${reversedWallets.map((wallet) => {
          const explorerImg = UiUtil.getWalletIcon(wallet);
          if (explorerImg) {
            return x4`<img crossorigin="anonymous" src="${explorerImg}">`;
          }
          const src2 = UiUtil.getWalletIcon({ id: wallet.id });
          return src2 ? x4`<img crossorigin="anonymous" src="${src2}">` : SvgUtil.WALLET_PLACEHOLDER;
        })} ${[...Array(4 - reversedWallets.length)].map(() => SvgUtil.WALLET_PLACEHOLDER)}</div><wcm-text variant="xsmall-regular">View All</wcm-text></button>`;
      }
    };
    WcmViewAllWalletsButton.styles = [ThemeUtil.globalCss, styles$7];
    WcmViewAllWalletsButton = __decorateClass$9([
      e6("wcm-view-all-wallets-button")
    ], WcmViewAllWalletsButton);
    styles$6 = i4`.wcm-qr-container{width:100%;display:flex;justify-content:center;align-items:center;aspect-ratio:1/1}`;
    __defProp$8 = Object.defineProperty;
    __getOwnPropDesc$8 = Object.getOwnPropertyDescriptor;
    __decorateClass$8 = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$8(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$8(target, key, result);
      return result;
    };
    WcmWalletConnectQr = class extends s7 {
      // -- lifecycle ---------------------------------------------------- //
      constructor() {
        super();
        this.walletId = "";
        this.imageId = "";
        this.uri = "";
        setTimeout(() => {
          const { walletConnectUri } = OptionsCtrl.state;
          this.uri = walletConnectUri;
        }, 0);
      }
      // -- private ------------------------------------------------------ //
      get overlayEl() {
        return UiUtil.getShadowRootElement(this, ".wcm-qr-container");
      }
      // -- render ------------------------------------------------------- //
      render() {
        return x4`<div class="wcm-qr-container">${this.uri ? x4`<wcm-qrcode size="${this.overlayEl.offsetWidth}" uri="${this.uri}" walletId="${l11(this.walletId)}" imageId="${l11(this.imageId)}"></wcm-qrcode>` : x4`<wcm-spinner></wcm-spinner>`}</div>`;
      }
    };
    WcmWalletConnectQr.styles = [ThemeUtil.globalCss, styles$6];
    __decorateClass$8([
      n9()
    ], WcmWalletConnectQr.prototype, "walletId", 2);
    __decorateClass$8([
      n9()
    ], WcmWalletConnectQr.prototype, "imageId", 2);
    __decorateClass$8([
      t4()
    ], WcmWalletConnectQr.prototype, "uri", 2);
    WcmWalletConnectQr = __decorateClass$8([
      e6("wcm-walletconnect-qr")
    ], WcmWalletConnectQr);
    __defProp$7 = Object.defineProperty;
    __getOwnPropDesc$7 = Object.getOwnPropertyDescriptor;
    __decorateClass$7 = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$7(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$7(target, key, result);
      return result;
    };
    WcmConnectWalletView = class extends s7 {
      // -- private ------------------------------------------------------ //
      viewTemplate() {
        if (CoreUtil.isAndroid() && !CoreUtil.isTelegram()) {
          return x4`<wcm-android-wallet-selection></wcm-android-wallet-selection>`;
        }
        if (CoreUtil.isMobile()) {
          return x4`<wcm-mobile-wallet-selection></wcm-mobile-wallet-selection>`;
        }
        return x4`<wcm-desktop-wallet-selection></wcm-desktop-wallet-selection>`;
      }
      // -- render ------------------------------------------------------- //
      render() {
        return x4`${this.viewTemplate()}<wcm-legal-notice></wcm-legal-notice>`;
      }
    };
    WcmConnectWalletView.styles = [ThemeUtil.globalCss];
    WcmConnectWalletView = __decorateClass$7([
      e6("wcm-connect-wallet-view")
    ], WcmConnectWalletView);
    styles$5 = i4`wcm-info-footer{flex-direction:column;align-items:center;display:flex;width:100%;padding:5px 0}wcm-text{text-align:center}`;
    __defProp$6 = Object.defineProperty;
    __getOwnPropDesc$6 = Object.getOwnPropertyDescriptor;
    __decorateClass$6 = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$6(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$6(target, key, result);
      return result;
    };
    WcmDesktopConnectingView = class extends s7 {
      // -- lifecycle ---------------------------------------------------- //
      constructor() {
        super();
        this.isError = false;
        this.openDesktopApp();
      }
      // -- private ------------------------------------------------------ //
      onFormatAndRedirect(uri) {
        const { desktop, name: name2 } = CoreUtil.getWalletRouterData();
        const nativeUrl = desktop == null ? void 0 : desktop.native;
        const universalUrl = desktop == null ? void 0 : desktop.universal;
        if (nativeUrl) {
          const href = CoreUtil.formatNativeUrl(nativeUrl, uri, name2);
          CoreUtil.openHref(href, "_self");
        } else if (universalUrl) {
          const href = CoreUtil.formatUniversalUrl(universalUrl, uri, name2);
          CoreUtil.openHref(href, "_blank");
        }
      }
      openDesktopApp() {
        const { walletConnectUri } = OptionsCtrl.state;
        const routerData = CoreUtil.getWalletRouterData();
        UiUtil.setRecentWallet(routerData);
        if (walletConnectUri) {
          this.onFormatAndRedirect(walletConnectUri);
        }
      }
      // -- render ------------------------------------------------------- //
      render() {
        const { name: name2, id, image_id } = CoreUtil.getWalletRouterData();
        const { isMobile: isMobile2, isWeb } = UiUtil.getCachedRouterWalletPlatforms();
        return x4`<wcm-modal-header title="${name2}" .onAction="${UiUtil.handleUriCopy}" .actionIcon="${SvgUtil.COPY_ICON}"></wcm-modal-header><wcm-modal-content><wcm-connector-waiting walletId="${id}" imageId="${l11(image_id)}" label="${`Continue in ${name2}...`}" .isError="${this.isError}"></wcm-connector-waiting></wcm-modal-content><wcm-info-footer><wcm-text color="secondary" variant="small-thin">${`Connection can continue loading if ${name2} is not installed on your device`}</wcm-text><wcm-platform-selection .isMobile="${isMobile2}" .isWeb="${isWeb}" .isRetry="${true}"><wcm-button .onClick="${this.openDesktopApp.bind(this)}" .iconRight="${SvgUtil.RETRY_ICON}">Retry</wcm-button></wcm-platform-selection></wcm-info-footer>`;
      }
    };
    WcmDesktopConnectingView.styles = [ThemeUtil.globalCss, styles$5];
    __decorateClass$6([
      t4()
    ], WcmDesktopConnectingView.prototype, "isError", 2);
    WcmDesktopConnectingView = __decorateClass$6([
      e6("wcm-desktop-connecting-view")
    ], WcmDesktopConnectingView);
    styles$4 = i4`wcm-info-footer{flex-direction:column;align-items:center;display:flex;width:100%;padding:5px 0}wcm-text{text-align:center}wcm-button{margin-top:15px}`;
    __defProp$5 = Object.defineProperty;
    __getOwnPropDesc$5 = Object.getOwnPropertyDescriptor;
    __decorateClass$5 = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$5(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$5(target, key, result);
      return result;
    };
    WcmInstallWalletView = class extends s7 {
      // -- private ------------------------------------------------------ //
      onInstall(uri) {
        if (uri) {
          CoreUtil.openHref(uri, "_blank");
        }
      }
      // -- render ------------------------------------------------------- //
      render() {
        const { name: name2, id, image_id, homepage } = CoreUtil.getWalletRouterData();
        return x4`<wcm-modal-header title="${name2}"></wcm-modal-header><wcm-modal-content><wcm-connector-waiting walletId="${id}" imageId="${l11(image_id)}" label="Not Detected" .isStale="${true}"></wcm-connector-waiting></wcm-modal-content><wcm-info-footer><wcm-text color="secondary" variant="small-thin">${`Download ${name2} to continue. If multiple browser extensions are installed, disable non ${name2} ones and try again`}</wcm-text><wcm-button .onClick="${() => this.onInstall(homepage)}" .iconLeft="${SvgUtil.ARROW_DOWN_ICON}">Download</wcm-button></wcm-info-footer>`;
      }
    };
    WcmInstallWalletView.styles = [ThemeUtil.globalCss, styles$4];
    WcmInstallWalletView = __decorateClass$5([
      e6("wcm-install-wallet-view")
    ], WcmInstallWalletView);
    styles$3 = i4`wcm-wallet-image{border-radius:var(--wcm-wallet-icon-large-border-radius);width:96px;height:96px;margin-bottom:20px}wcm-info-footer{display:flex;width:100%}.wcm-app-store{justify-content:space-between}.wcm-app-store wcm-wallet-image{margin-right:10px;margin-bottom:0;width:28px;height:28px;border-radius:var(--wcm-wallet-icon-small-border-radius)}.wcm-app-store div{display:flex;align-items:center}.wcm-app-store wcm-button{margin-right:-10px}.wcm-note{flex-direction:column;align-items:center;padding:5px 0}.wcm-note wcm-text{text-align:center}wcm-platform-selection{margin-top:-15px}.wcm-note wcm-text{margin-top:15px}.wcm-note wcm-text span{color:var(--wcm-accent-color)}`;
    __defProp$4 = Object.defineProperty;
    __getOwnPropDesc$4 = Object.getOwnPropertyDescriptor;
    __decorateClass$4 = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$4(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$4(target, key, result);
      return result;
    };
    WcmMobileConnectingView = class extends s7 {
      // -- lifecycle ---------------------------------------------------- //
      constructor() {
        super();
        this.isError = false;
        this.openMobileApp();
      }
      // -- private ------------------------------------------------------ //
      onFormatAndRedirect(uri, forceUniversalUrl = false) {
        const { mobile, name: name2 } = CoreUtil.getWalletRouterData();
        const nativeUrl = mobile == null ? void 0 : mobile.native;
        const universalUrl = mobile == null ? void 0 : mobile.universal;
        const target = CoreUtil.isTelegram() ? "_blank" : "_self";
        const preferUniversal = forceUniversalUrl || (CoreUtil.isTelegram() && universalUrl);
        if (nativeUrl && !preferUniversal) {
          const href = CoreUtil.formatNativeUrl(nativeUrl, uri, name2);
          CoreUtil.openHref(href, target);
        } else if (universalUrl) {
          const href = CoreUtil.formatUniversalUrl(universalUrl, uri, name2);
          CoreUtil.openHref(href, target);
        }
      }
      openMobileApp(forceUniversalUrl = false) {
        const { walletConnectUri } = OptionsCtrl.state;
        const routerData = CoreUtil.getWalletRouterData();
        if (walletConnectUri) {
          this.onFormatAndRedirect(walletConnectUri, forceUniversalUrl);
        }
        UiUtil.setRecentWallet(routerData);
      }
      onGoToAppStore(downloadUrl) {
        if (downloadUrl) {
          CoreUtil.openHref(downloadUrl, "_blank");
        }
      }
      // -- render ------------------------------------------------------- //
      render() {
        const { name: name2, id, image_id, app, mobile } = CoreUtil.getWalletRouterData();
        const { isWeb } = UiUtil.getCachedRouterWalletPlatforms();
        const downloadUrl = app == null ? void 0 : app.ios;
        const universalUrl = mobile == null ? void 0 : mobile.universal;
        return x4`<wcm-modal-header title="${name2}"></wcm-modal-header><wcm-modal-content><wcm-connector-waiting walletId="${id}" imageId="${l11(image_id)}" label="Tap 'Open' to continue…" .isError="${this.isError}"></wcm-connector-waiting></wcm-modal-content><wcm-info-footer class="wcm-note"><wcm-platform-selection .isWeb="${isWeb}" .isRetry="${true}"><wcm-button .onClick="${() => this.openMobileApp(false)}" .iconRight="${SvgUtil.RETRY_ICON}">Retry</wcm-button></wcm-platform-selection>${universalUrl ? x4`<wcm-text color="secondary" variant="small-thin">Still doesn't work? <span tabindex="0" @click="${() => this.openMobileApp(true)}">Try this alternate link</span></wcm-text>` : null}</wcm-info-footer><wcm-info-footer class="wcm-app-store"><div><wcm-wallet-image walletId="${id}" imageId="${l11(image_id)}"></wcm-wallet-image><wcm-text>${`Get ${name2}`}</wcm-text></div><wcm-button .iconRight="${SvgUtil.ARROW_RIGHT_ICON}" .onClick="${() => this.onGoToAppStore(downloadUrl)}" variant="ghost">App Store</wcm-button></wcm-info-footer>`;
      }
    };
    WcmMobileConnectingView.styles = [ThemeUtil.globalCss, styles$3];
    __decorateClass$4([
      t4()
    ], WcmMobileConnectingView.prototype, "isError", 2);
    WcmMobileConnectingView = __decorateClass$4([
      e6("wcm-mobile-connecting-view")
    ], WcmMobileConnectingView);
    styles$2 = i4`wcm-info-footer{flex-direction:column;align-items:center;display:flex;width:100%;padding:5px 0}wcm-text{text-align:center}`;
    __defProp$3 = Object.defineProperty;
    __getOwnPropDesc$3 = Object.getOwnPropertyDescriptor;
    __decorateClass$3 = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$3(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$3(target, key, result);
      return result;
    };
    WcmMobileQrConnectingView = class extends s7 {
      // -- render ------------------------------------------------------- //
      render() {
        const { name: name2, id, image_id } = CoreUtil.getWalletRouterData();
        const { isDesktop, isWeb } = UiUtil.getCachedRouterWalletPlatforms();
        return x4`<wcm-modal-header title="${name2}" .onAction="${UiUtil.handleUriCopy}" .actionIcon="${SvgUtil.COPY_ICON}"></wcm-modal-header><wcm-modal-content><wcm-walletconnect-qr walletId="${id}" imageId="${l11(image_id)}"></wcm-walletconnect-qr></wcm-modal-content><wcm-info-footer><wcm-text color="secondary" variant="small-thin">${`Scan this QR Code with your phone's camera or inside ${name2} app`}</wcm-text><wcm-platform-selection .isDesktop="${isDesktop}" .isWeb="${isWeb}"></wcm-platform-selection></wcm-info-footer>`;
      }
    };
    WcmMobileQrConnectingView.styles = [ThemeUtil.globalCss, styles$2];
    WcmMobileQrConnectingView = __decorateClass$3([
      e6("wcm-mobile-qr-connecting-view")
    ], WcmMobileQrConnectingView);
    __defProp$22 = Object.defineProperty;
    __getOwnPropDesc$2 = Object.getOwnPropertyDescriptor;
    __decorateClass$2 = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$2(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$22(target, key, result);
      return result;
    };
    WcmQrcodeView = class extends s7 {
      // -- render ------------------------------------------------------- //
      render() {
        return x4`<wcm-modal-header title="Scan the code" .onAction="${UiUtil.handleUriCopy}" .actionIcon="${SvgUtil.COPY_ICON}"></wcm-modal-header><wcm-modal-content><wcm-walletconnect-qr></wcm-walletconnect-qr></wcm-modal-content>`;
      }
    };
    WcmQrcodeView.styles = [ThemeUtil.globalCss];
    WcmQrcodeView = __decorateClass$2([
      e6("wcm-qrcode-view")
    ], WcmQrcodeView);
    styles$1 = i4`wcm-modal-content{height:clamp(200px,60vh,600px);display:block;overflow:scroll;scrollbar-width:none;position:relative;margin-top:1px}.wcm-grid{display:grid;grid-template-columns:repeat(4,80px);justify-content:space-between;margin:-15px -10px;padding-top:20px}wcm-modal-content::after,wcm-modal-content::before{content:'';position:fixed;pointer-events:none;z-index:1;width:100%;height:20px;opacity:1}wcm-modal-content::before{box-shadow:0 -1px 0 0 var(--wcm-color-bg-1);background:linear-gradient(var(--wcm-color-bg-1),rgba(255,255,255,0))}wcm-modal-content::after{box-shadow:0 1px 0 0 var(--wcm-color-bg-1);background:linear-gradient(rgba(255,255,255,0),var(--wcm-color-bg-1));top:calc(100% - 20px)}wcm-modal-content::-webkit-scrollbar{display:none}.wcm-placeholder-block{display:flex;justify-content:center;align-items:center;height:100px;overflow:hidden}.wcm-empty,.wcm-loading{display:flex}.wcm-loading .wcm-placeholder-block{height:100%}.wcm-end-reached .wcm-placeholder-block{height:0;opacity:0}.wcm-empty .wcm-placeholder-block{opacity:1;height:100%}wcm-wallet-button{margin:calc((100% - 60px)/ 3) 0}`;
    __defProp$12 = Object.defineProperty;
    __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
    __decorateClass$1 = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$1(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp$12(target, key, result);
      return result;
    };
    PAGE_ENTRIES = 40;
    WcmWalletExplorerView = class extends s7 {
      constructor() {
        super(...arguments);
        this.loading = !ExplorerCtrl.state.wallets.listings.length;
        this.firstFetch = !ExplorerCtrl.state.wallets.listings.length;
        this.search = "";
        this.endReached = false;
        this.intersectionObserver = void 0;
        this.searchDebounce = UiUtil.debounce((value) => {
          if (value.length >= 1) {
            this.firstFetch = true;
            this.endReached = false;
            this.search = value;
            ExplorerCtrl.resetSearch();
            this.fetchWallets();
          } else if (this.search) {
            this.search = "";
            this.endReached = this.isLastPage();
            ExplorerCtrl.resetSearch();
          }
        });
      }
      // -- lifecycle ---------------------------------------------------- //
      firstUpdated() {
        this.createPaginationObserver();
      }
      disconnectedCallback() {
        var _a;
        (_a = this.intersectionObserver) == null ? void 0 : _a.disconnect();
      }
      // -- private ------------------------------------------------------ //
      get placeholderEl() {
        return UiUtil.getShadowRootElement(this, ".wcm-placeholder-block");
      }
      createPaginationObserver() {
        this.intersectionObserver = new IntersectionObserver(([element]) => {
          if (element.isIntersecting && !(this.search && this.firstFetch)) {
            this.fetchWallets();
          }
        });
        this.intersectionObserver.observe(this.placeholderEl);
      }
      isLastPage() {
        const { wallets, search } = ExplorerCtrl.state;
        const { listings, total } = this.search ? search : wallets;
        return total <= PAGE_ENTRIES || listings.length >= total;
      }
      async fetchWallets() {
        var _a;
        const { wallets, search } = ExplorerCtrl.state;
        const { listings, total, page } = this.search ? search : wallets;
        if (!this.endReached && (this.firstFetch || total > PAGE_ENTRIES && listings.length < total)) {
          try {
            this.loading = true;
            const chains = (_a = OptionsCtrl.state.chains) == null ? void 0 : _a.join(",");
            const { listings: newListings } = await ExplorerCtrl.getWallets({
              page: this.firstFetch ? 1 : page + 1,
              entries: PAGE_ENTRIES,
              search: this.search,
              version: 2,
              chains
            });
            const explorerImages = newListings.map((wallet) => UiUtil.getWalletIcon(wallet));
            await Promise.all([
              ...explorerImages.map(async (url) => UiUtil.preloadImage(url)),
              CoreUtil.wait(300)
            ]);
            this.endReached = this.isLastPage();
          } catch (err) {
            console.error(err);
            ToastCtrl.openToast(UiUtil.getErrorMessage(err), "error");
          } finally {
            this.loading = false;
            this.firstFetch = false;
          }
        }
      }
      onConnect(listing) {
        if (CoreUtil.isAndroid()) {
          UiUtil.handleMobileLinking(listing);
        } else {
          UiUtil.goToConnectingView(listing);
        }
      }
      onSearchChange(event) {
        const { value } = event.target;
        this.searchDebounce(value);
      }
      // -- render ------------------------------------------------------- //
      render() {
        const { wallets, search } = ExplorerCtrl.state;
        const { listings } = this.search ? search : wallets;
        const isLoading = this.loading && !listings.length;
        const isSearch = this.search.length >= 3;
        let manualWallets = TemplateUtil.manualWalletsTemplate();
        let recomendedWallets = TemplateUtil.recomendedWalletsTemplate(true);
        if (isSearch) {
          manualWallets = manualWallets.filter(
            ({ values }) => UiUtil.caseSafeIncludes(values[0], this.search)
          );
          recomendedWallets = recomendedWallets.filter(
            ({ values }) => UiUtil.caseSafeIncludes(values[0], this.search)
          );
        }
        const isEmpty = !this.loading && !listings.length && !recomendedWallets.length;
        const classes = {
          "wcm-loading": isLoading,
          "wcm-end-reached": this.endReached || !this.loading,
          "wcm-empty": isEmpty
        };
        return x4`<wcm-modal-header><wcm-search-input .onChange="${this.onSearchChange.bind(this)}"></wcm-search-input></wcm-modal-header><wcm-modal-content class="${o9(classes)}"><div class="wcm-grid">${isLoading ? null : manualWallets} ${isLoading ? null : recomendedWallets} ${isLoading ? null : listings.map(
          (listing) => x4`${listing ? x4`<wcm-wallet-button imageId="${listing.image_id}" name="${listing.name}" walletId="${listing.id}" .onClick="${() => this.onConnect(listing)}"></wcm-wallet-button>` : null}`
        )}</div><div class="wcm-placeholder-block">${isEmpty ? x4`<wcm-text variant="big-bold" color="secondary">No results found</wcm-text>` : null} ${!isEmpty && this.loading ? x4`<wcm-spinner></wcm-spinner>` : null}</div></wcm-modal-content>`;
      }
    };
    WcmWalletExplorerView.styles = [ThemeUtil.globalCss, styles$1];
    __decorateClass$1([
      t4()
    ], WcmWalletExplorerView.prototype, "loading", 2);
    __decorateClass$1([
      t4()
    ], WcmWalletExplorerView.prototype, "firstFetch", 2);
    __decorateClass$1([
      t4()
    ], WcmWalletExplorerView.prototype, "search", 2);
    __decorateClass$1([
      t4()
    ], WcmWalletExplorerView.prototype, "endReached", 2);
    WcmWalletExplorerView = __decorateClass$1([
      e6("wcm-wallet-explorer-view")
    ], WcmWalletExplorerView);
    styles = i4`wcm-info-footer{flex-direction:column;align-items:center;display:flex;width:100%;padding:5px 0}wcm-text{text-align:center}`;
    __defProp3 = Object.defineProperty;
    __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    __decorateClass = (decorators, target, key, kind) => {
      var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc2(target, key) : target;
      for (var i8 = decorators.length - 1, decorator; i8 >= 0; i8--)
        if (decorator = decorators[i8])
          result = (kind ? decorator(target, key, result) : decorator(result)) || result;
      if (kind && result)
        __defProp3(target, key, result);
      return result;
    };
    WcmWebConnectingView = class extends s7 {
      // -- lifecycle ---------------------------------------------------- //
      constructor() {
        super();
        this.isError = false;
        this.openWebWallet();
      }
      // -- private ------------------------------------------------------ //
      onFormatAndRedirect(uri) {
        const { desktop, name: name2 } = CoreUtil.getWalletRouterData();
        const universalUrl = desktop == null ? void 0 : desktop.universal;
        if (universalUrl) {
          const href = CoreUtil.formatUniversalUrl(universalUrl, uri, name2);
          CoreUtil.openHref(href, "_blank");
        }
      }
      openWebWallet() {
        const { walletConnectUri } = OptionsCtrl.state;
        const routerData = CoreUtil.getWalletRouterData();
        UiUtil.setRecentWallet(routerData);
        if (walletConnectUri) {
          this.onFormatAndRedirect(walletConnectUri);
        }
      }
      // -- render ------------------------------------------------------- //
      render() {
        const { name: name2, id, image_id } = CoreUtil.getWalletRouterData();
        const { isMobile: isMobile2, isDesktop } = UiUtil.getCachedRouterWalletPlatforms();
        const isMobilePlatform = CoreUtil.isMobile();
        return x4`<wcm-modal-header title="${name2}" .onAction="${UiUtil.handleUriCopy}" .actionIcon="${SvgUtil.COPY_ICON}"></wcm-modal-header><wcm-modal-content><wcm-connector-waiting walletId="${id}" imageId="${l11(image_id)}" label="${`Continue in ${name2}...`}" .isError="${this.isError}"></wcm-connector-waiting></wcm-modal-content><wcm-info-footer><wcm-text color="secondary" variant="small-thin">${`${name2} web app has opened in a new tab. Go there, accept the connection, and come back`}</wcm-text><wcm-platform-selection .isMobile="${isMobile2}" .isDesktop="${isMobilePlatform ? false : isDesktop}" .isRetry="${true}"><wcm-button .onClick="${this.openWebWallet.bind(this)}" .iconRight="${SvgUtil.RETRY_ICON}">Retry</wcm-button></wcm-platform-selection></wcm-info-footer>`;
      }
    };
    WcmWebConnectingView.styles = [ThemeUtil.globalCss, styles];
    __decorateClass([
      t4()
    ], WcmWebConnectingView.prototype, "isError", 2);
    WcmWebConnectingView = __decorateClass([
      e6("wcm-web-connecting-view")
    ], WcmWebConnectingView);
  }
});

// node_modules/@walletconnect/core/dist/index.es.js
var import_events7 = __toESM(require_events());

// node_modules/@walletconnect/heartbeat/dist/index.es.js
var import_events = __toESM(require_events());
var import_time = __toESM(require_cjs());

// node_modules/@walletconnect/events/dist/esm/events.js
var IEvents = class {
};

// node_modules/@walletconnect/heartbeat/dist/index.es.js
var n = class extends IEvents {
  constructor(e10) {
    super();
  }
};
var s = import_time.FIVE_SECONDS;
var r = { pulse: "heartbeat_pulse" };
var i = class _i3 extends n {
  constructor(e10) {
    super(e10), this.events = new import_events.EventEmitter(), this.interval = s, this.interval = e10?.interval || s;
  }
  static async init(e10) {
    const t6 = new _i3(e10);
    return await t6.init(), t6;
  }
  async init() {
    await this.initialize();
  }
  stop() {
    clearInterval(this.intervalRef);
  }
  on(e10, t6) {
    this.events.on(e10, t6);
  }
  once(e10, t6) {
    this.events.once(e10, t6);
  }
  off(e10, t6) {
    this.events.off(e10, t6);
  }
  removeListener(e10, t6) {
    this.events.removeListener(e10, t6);
  }
  async initialize() {
    this.intervalRef = setInterval(() => this.pulse(), (0, import_time.toMiliseconds)(this.interval));
  }
  pulse() {
    this.events.emit(r.pulse);
  }
};

// node_modules/destr/dist/index.mjs
var suspectProtoRx = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
var suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
var JsonSigRx = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
function jsonParseTransform(key, value) {
  if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
    warnKeyDropped(key);
    return;
  }
  return value;
}
function warnKeyDropped(key) {
  console.warn(`[destr] Dropping "${key}" key to prevent prototype pollution.`);
}
function destr(value, options = {}) {
  if (typeof value !== "string") {
    return value;
  }
  if (value[0] === '"' && value[value.length - 1] === '"' && value.indexOf("\\") === -1) {
    return value.slice(1, -1);
  }
  const _value = value.trim();
  if (_value.length <= 9) {
    switch (_value.toLowerCase()) {
      case "true": {
        return true;
      }
      case "false": {
        return false;
      }
      case "undefined": {
        return void 0;
      }
      case "null": {
        return null;
      }
      case "nan": {
        return Number.NaN;
      }
      case "infinity": {
        return Number.POSITIVE_INFINITY;
      }
      case "-infinity": {
        return Number.NEGATIVE_INFINITY;
      }
    }
  }
  if (!JsonSigRx.test(value)) {
    if (options.strict) {
      throw new SyntaxError("[destr] Invalid JSON");
    }
    return value;
  }
  try {
    if (suspectProtoRx.test(value) || suspectConstructorRx.test(value)) {
      if (options.strict) {
        throw new Error("[destr] Possible prototype pollution");
      }
      return JSON.parse(value, jsonParseTransform);
    }
    return JSON.parse(value);
  } catch (error) {
    if (options.strict) {
      throw error;
    }
    return value;
  }
}

// node_modules/@walletconnect/keyvaluestorage/node_modules/unstorage/dist/shared/unstorage.lWbgcyKt.mjs
function wrapToPromise(value) {
  if (!value || typeof value.then !== "function") {
    return Promise.resolve(value);
  }
  return value;
}
function asyncCall(function_, ...arguments_) {
  try {
    return wrapToPromise(function_(...arguments_));
  } catch (error) {
    return Promise.reject(error);
  }
}
function isPrimitive(value) {
  const type = typeof value;
  return value === null || type !== "object" && type !== "function";
}
function isPureObject(value) {
  const proto = Object.getPrototypeOf(value);
  return !proto || proto.isPrototypeOf(Object);
}
function stringify(value) {
  if (isPrimitive(value)) {
    return String(value);
  }
  if (isPureObject(value) || Array.isArray(value)) {
    return JSON.stringify(value);
  }
  if (typeof value.toJSON === "function") {
    return stringify(value.toJSON());
  }
  throw new Error("[unstorage] Cannot stringify value!");
}
var BASE64_PREFIX = "base64:";
function serializeRaw(value) {
  if (typeof value === "string") {
    return value;
  }
  return BASE64_PREFIX + base64Encode(value);
}
function deserializeRaw(value) {
  if (typeof value !== "string") {
    return value;
  }
  if (!value.startsWith(BASE64_PREFIX)) {
    return value;
  }
  return base64Decode(value.slice(BASE64_PREFIX.length));
}
function base64Decode(input) {
  if (globalThis.Buffer) {
    return Buffer.from(input, "base64");
  }
  return Uint8Array.from(
    globalThis.atob(input),
    (c9) => c9.codePointAt(0)
  );
}
function base64Encode(input) {
  if (globalThis.Buffer) {
    return Buffer.from(input).toString("base64");
  }
  return globalThis.btoa(String.fromCodePoint(...input));
}
function normalizeKey(key) {
  if (!key) {
    return "";
  }
  return key.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
}
function hasDotSegment(key) {
  return key.split(":").some((segment) => segment === "." || segment === "..");
}
function joinKeys(...keys2) {
  return normalizeKey(keys2.join(":"));
}
function normalizeBaseKey(base3) {
  base3 = normalizeKey(base3);
  return base3 ? base3 + ":" : "";
}
function filterKeyByDepth(key, depth) {
  if (depth === void 0) {
    return true;
  }
  let substrCount = 0;
  let index = key.indexOf(":");
  while (index > -1) {
    substrCount++;
    index = key.indexOf(":", index + 1);
  }
  return substrCount <= depth;
}
function filterKeyByBase(key, base3) {
  if (base3) {
    return key.startsWith(base3) && key[key.length - 1] !== "$";
  }
  return key[key.length - 1] !== "$";
}

// node_modules/@walletconnect/keyvaluestorage/node_modules/unstorage/dist/index.mjs
function defineDriver(factory) {
  return factory;
}
var DRIVER_NAME = "memory";
var memory = defineDriver(() => {
  const data2 = /* @__PURE__ */ new Map();
  return {
    name: DRIVER_NAME,
    getInstance: () => data2,
    hasItem(key) {
      return data2.has(key);
    },
    getItem(key) {
      return data2.get(key) ?? null;
    },
    getItemRaw(key) {
      return data2.get(key) ?? null;
    },
    setItem(key, value) {
      data2.set(key, value);
    },
    setItemRaw(key, value) {
      data2.set(key, value);
    },
    removeItem(key) {
      data2.delete(key);
    },
    getKeys() {
      return [...data2.keys()];
    },
    clear() {
      data2.clear();
    },
    dispose() {
      data2.clear();
    }
  };
});
function createStorage(options = {}) {
  const context = {
    mounts: { "": options.driver || memory() },
    mountpoints: [""],
    watching: false,
    watchListeners: [],
    unwatch: {}
  };
  const normalizeItemKey = (key) => {
    const normalizedKey = normalizeKey(key);
    if (!normalizedKey || hasDotSegment(normalizedKey)) {
      throw new Error(`[unstorage] Invalid key: ${JSON.stringify(key)}`);
    }
    return normalizedKey;
  };
  const normalizeBase = (base3) => {
    const normalizedBase = normalizeBaseKey(base3);
    if (hasDotSegment(normalizedBase)) {
      throw new Error(`[unstorage] Invalid base: ${JSON.stringify(base3)}`);
    }
    return normalizedBase;
  };
  const getMount = (key) => {
    for (const base3 of context.mountpoints) {
      if (key.startsWith(base3)) {
        return {
          base: base3,
          relativeKey: key.slice(base3.length),
          driver: context.mounts[base3]
        };
      }
    }
    return {
      base: "",
      relativeKey: key,
      driver: context.mounts[""]
    };
  };
  const getMounts = (base3, includeParent) => {
    return context.mountpoints.filter(
      (mountpoint) => mountpoint.startsWith(base3) || includeParent && base3.startsWith(mountpoint)
    ).map((mountpoint) => ({
      relativeBase: base3.length > mountpoint.length ? base3.slice(mountpoint.length) : void 0,
      mountpoint,
      driver: context.mounts[mountpoint]
    }));
  };
  const onChange = (event, key) => {
    if (!context.watching) {
      return;
    }
    key = normalizeKey(key);
    for (const listener of context.watchListeners) {
      listener(event, key);
    }
  };
  const startWatch = async () => {
    if (context.watching) {
      return;
    }
    context.watching = true;
    for (const mountpoint in context.mounts) {
      context.unwatch[mountpoint] = await watch(
        context.mounts[mountpoint],
        onChange,
        mountpoint
      );
    }
  };
  const stopWatch = async () => {
    if (!context.watching) {
      return;
    }
    for (const mountpoint in context.unwatch) {
      await context.unwatch[mountpoint]();
    }
    context.unwatch = {};
    context.watching = false;
  };
  const runBatch = (items, commonOptions, cb) => {
    const batches = /* @__PURE__ */ new Map();
    const getBatch = (mount) => {
      let batch = batches.get(mount.base);
      if (!batch) {
        batch = {
          driver: mount.driver,
          base: mount.base,
          items: []
        };
        batches.set(mount.base, batch);
      }
      return batch;
    };
    for (const item of items) {
      const isStringItem = typeof item === "string";
      const key = normalizeItemKey(isStringItem ? item : item.key);
      const value = isStringItem ? void 0 : item.value;
      const options2 = isStringItem || !item.options ? commonOptions : { ...commonOptions, ...item.options };
      const mount = getMount(key);
      getBatch(mount).items.push({
        key,
        value,
        relativeKey: mount.relativeKey,
        options: options2
      });
    }
    return Promise.all([...batches.values()].map((batch) => cb(batch))).then(
      (r6) => r6.flat()
    );
  };
  const storage = {
    // Item
    async hasItem(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.hasItem, relativeKey, opts);
    },
    async getItem(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => destr(value)
      );
    },
    async getItems(items, commonOptions = {}) {
      return runBatch(items, commonOptions, (batch) => {
        if (batch.driver.getItems) {
          return asyncCall(
            batch.driver.getItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              options: item.options
            })),
            commonOptions
          ).then(
            (r6) => r6.map((item) => ({
              key: joinKeys(batch.base, item.key),
              value: destr(item.value)
            }))
          );
        }
        return Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.getItem,
              item.relativeKey,
              item.options
            ).then((value) => ({
              key: item.key,
              value: destr(value)
            }));
          })
        );
      });
    },
    async getItemRaw(key, opts = {}) {
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.getItemRaw) {
        return asyncCall(driver.getItemRaw, relativeKey, opts);
      }
      return asyncCall(driver.getItem, relativeKey, opts).then(
        (value) => deserializeRaw(value)
      );
    },
    async setItem(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key);
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.setItem) {
        return;
      }
      await asyncCall(driver.setItem, relativeKey, stringify(value), opts);
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async setItems(items, commonOptions) {
      await runBatch(items, commonOptions, async (batch) => {
        if (batch.driver.setItems) {
          return asyncCall(
            batch.driver.setItems,
            batch.items.map((item) => ({
              key: item.relativeKey,
              value: stringify(item.value),
              options: item.options
            })),
            commonOptions
          );
        }
        if (!batch.driver.setItem) {
          return;
        }
        await Promise.all(
          batch.items.map((item) => {
            return asyncCall(
              batch.driver.setItem,
              item.relativeKey,
              stringify(item.value),
              item.options
            );
          })
        );
      });
    },
    async setItemRaw(key, value, opts = {}) {
      if (value === void 0) {
        return storage.removeItem(key, opts);
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (driver.setItemRaw) {
        await asyncCall(driver.setItemRaw, relativeKey, value, opts);
      } else if (driver.setItem) {
        await asyncCall(driver.setItem, relativeKey, serializeRaw(value), opts);
      } else {
        return;
      }
      if (!driver.watch) {
        onChange("update", key);
      }
    },
    async removeItem(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { removeMeta: opts };
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      if (!driver.removeItem) {
        return;
      }
      await asyncCall(driver.removeItem, relativeKey, opts);
      if (opts.removeMeta || opts.removeMata) {
        await asyncCall(driver.removeItem, relativeKey + "$", opts);
      }
      if (!driver.watch) {
        onChange("remove", key);
      }
    },
    // Meta
    async getMeta(key, opts = {}) {
      if (typeof opts === "boolean") {
        opts = { nativeOnly: opts };
      }
      key = normalizeItemKey(key);
      const { relativeKey, driver } = getMount(key);
      const meta = /* @__PURE__ */ Object.create(null);
      if (driver.getMeta) {
        Object.assign(meta, await asyncCall(driver.getMeta, relativeKey, opts));
      }
      if (!opts.nativeOnly) {
        const value = await asyncCall(
          driver.getItem,
          relativeKey + "$",
          opts
        ).then((value_) => destr(value_));
        if (value && typeof value === "object") {
          if (typeof value.atime === "string") {
            value.atime = new Date(value.atime);
          }
          if (typeof value.mtime === "string") {
            value.mtime = new Date(value.mtime);
          }
          Object.assign(meta, value);
        }
      }
      return meta;
    },
    async setMeta(key, value, opts = {}) {
      return this.setItem(normalizeItemKey(key) + "$", value, opts);
    },
    async removeMeta(key, opts = {}) {
      return this.removeItem(normalizeItemKey(key) + "$", opts);
    },
    // Keys
    async getKeys(base3, opts = {}) {
      base3 = normalizeBase(base3);
      const mounts = getMounts(base3, true);
      let maskedMounts = [];
      const allKeys = [];
      let allMountsSupportMaxDepth = true;
      for (const mount of mounts) {
        if (!mount.driver.flags?.maxDepth) {
          allMountsSupportMaxDepth = false;
        }
        const rawKeys = await asyncCall(
          mount.driver.getKeys,
          mount.relativeBase,
          opts
        );
        for (const key of rawKeys) {
          const fullKey = mount.mountpoint + normalizeKey(key);
          if (!maskedMounts.some((p5) => fullKey.startsWith(p5))) {
            allKeys.push(fullKey);
          }
        }
        maskedMounts = [
          mount.mountpoint,
          ...maskedMounts.filter((p5) => !p5.startsWith(mount.mountpoint))
        ];
      }
      const shouldFilterByDepth = opts.maxDepth !== void 0 && !allMountsSupportMaxDepth;
      return allKeys.filter(
        (key) => (!shouldFilterByDepth || filterKeyByDepth(key, opts.maxDepth)) && filterKeyByBase(key, base3)
      );
    },
    // Utils
    async clear(base3, opts = {}) {
      base3 = normalizeBase(base3);
      await Promise.all(
        getMounts(base3, false).map(async (m4) => {
          if (m4.driver.clear) {
            return asyncCall(m4.driver.clear, m4.relativeBase, opts);
          }
          if (m4.driver.removeItem) {
            const keys2 = await m4.driver.getKeys(m4.relativeBase || "", opts);
            return Promise.all(
              keys2.map((key) => m4.driver.removeItem(key, opts))
            );
          }
        })
      );
    },
    async dispose() {
      await Promise.all(
        Object.values(context.mounts).map((driver) => dispose(driver))
      );
    },
    async watch(callback) {
      await startWatch();
      context.watchListeners.push(callback);
      return async () => {
        context.watchListeners = context.watchListeners.filter(
          (listener) => listener !== callback
        );
        if (context.watchListeners.length === 0) {
          await stopWatch();
        }
      };
    },
    async unwatch() {
      context.watchListeners = [];
      await stopWatch();
    },
    // Mount
    mount(base3, driver) {
      base3 = normalizeBase(base3);
      if (base3 && context.mounts[base3]) {
        throw new Error(`already mounted at ${base3}`);
      }
      if (base3) {
        context.mountpoints.push(base3);
        context.mountpoints.sort((a5, b6) => b6.length - a5.length);
      }
      context.mounts[base3] = driver;
      if (context.watching) {
        Promise.resolve(watch(driver, onChange, base3)).then((unwatcher) => {
          context.unwatch[base3] = unwatcher;
        }).catch(console.error);
      }
      return storage;
    },
    async unmount(base3, _dispose = true) {
      base3 = normalizeBaseKey(base3);
      if (!base3 || !context.mounts[base3]) {
        return;
      }
      if (context.watching && base3 in context.unwatch) {
        context.unwatch[base3]?.();
        delete context.unwatch[base3];
      }
      if (_dispose) {
        await dispose(context.mounts[base3]);
      }
      context.mountpoints = context.mountpoints.filter((key) => key !== base3);
      delete context.mounts[base3];
    },
    getMount(key = "") {
      key = normalizeKey(key) + ":";
      const m4 = getMount(key);
      return {
        driver: m4.driver,
        base: m4.base
      };
    },
    getMounts(base3 = "", opts = {}) {
      base3 = normalizeKey(base3);
      const mounts = getMounts(base3, opts.parents);
      return mounts.map((m4) => ({
        driver: m4.driver,
        base: m4.mountpoint
      }));
    },
    // Aliases
    keys: (base3, opts = {}) => storage.getKeys(base3, opts),
    get: (key, opts = {}) => storage.getItem(key, opts),
    set: (key, value, opts = {}) => storage.setItem(key, value, opts),
    has: (key, opts = {}) => storage.hasItem(key, opts),
    del: (key, opts = {}) => storage.removeItem(key, opts),
    remove: (key, opts = {}) => storage.removeItem(key, opts)
  };
  return storage;
}
function watch(driver, onChange, base3) {
  return driver.watch ? driver.watch((event, key) => onChange(event, base3 + key)) : () => {
  };
}
async function dispose(driver) {
  if (typeof driver.dispose === "function") {
    await asyncCall(driver.dispose);
  }
}

// node_modules/idb-keyval/dist/index.js
function promisifyRequest(request) {
  return new Promise((resolve, reject) => {
    request.oncomplete = request.onsuccess = () => resolve(request.result);
    request.onabort = request.onerror = () => reject(request.error);
  });
}
function createStore(dbName, storeName) {
  let dbp;
  const getDB = () => {
    if (dbp)
      return dbp;
    const request = indexedDB.open(dbName);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    dbp = promisifyRequest(request);
    dbp.then((db) => {
      db.onclose = () => dbp = void 0;
    }, () => {
      dbp = void 0;
    });
    return dbp;
  };
  return (txMode, callback) => getDB().then((db) => callback(db.transaction(storeName, txMode).objectStore(storeName)));
}
var defaultGetStoreFunc;
function defaultGetStore() {
  if (!defaultGetStoreFunc) {
    defaultGetStoreFunc = createStore("keyval-store", "keyval");
  }
  return defaultGetStoreFunc;
}
function get(key, customStore = defaultGetStore()) {
  return customStore("readonly", (store) => promisifyRequest(store.get(key)));
}
function set(key, value, customStore = defaultGetStore()) {
  return customStore("readwrite", (store) => {
    store.put(value, key);
    return promisifyRequest(store.transaction);
  });
}
function del(key, customStore = defaultGetStore()) {
  return customStore("readwrite", (store) => {
    store.delete(key);
    return promisifyRequest(store.transaction);
  });
}
function clear(customStore = defaultGetStore()) {
  return customStore("readwrite", (store) => {
    store.clear();
    return promisifyRequest(store.transaction);
  });
}
function eachCursor(store, callback) {
  store.openCursor().onsuccess = function() {
    if (!this.result)
      return;
    callback(this.result);
    this.result.continue();
  };
  return promisifyRequest(store.transaction);
}
function keys(customStore = defaultGetStore()) {
  return customStore("readonly", (store) => {
    if (store.getAllKeys) {
      return promisifyRequest(store.getAllKeys());
    }
    const items = [];
    return eachCursor(store, (cursor) => items.push(cursor.key)).then(() => items);
  });
}

// node_modules/@walletconnect/safe-json/dist/esm/index.js
var JSONStringify = (data2) => JSON.stringify(data2, (_4, value) => typeof value === "bigint" ? value.toString() + "n" : value);
var JSONParse = (json) => {
  const numbersBiggerThanMaxInt = /([\[:])?(\d{17,}|(?:[9](?:[1-9]07199254740991|0[1-9]7199254740991|00[8-9]199254740991|007[2-9]99254740991|007199[3-9]54740991|0071992[6-9]4740991|00719925[5-9]740991|007199254[8-9]40991|0071992547[5-9]0991|00719925474[1-9]991|00719925474099[2-9])))([,\}\]])/g;
  const serializedData = json.replace(numbersBiggerThanMaxInt, '$1"$2n"$3');
  return JSON.parse(serializedData, (_4, value) => {
    const isCustomFormatBigInt = typeof value === "string" && value.match(/^\d+n$/);
    if (isCustomFormatBigInt)
      return BigInt(value.substring(0, value.length - 1));
    return value;
  });
};
function safeJsonParse(value) {
  if (typeof value !== "string") {
    throw new Error(`Cannot safe json parse value of type ${typeof value}`);
  }
  try {
    return JSONParse(value);
  } catch (_a) {
    return value;
  }
}
function safeJsonStringify(value) {
  return typeof value === "string" ? value : JSONStringify(value) || "";
}

// node_modules/@walletconnect/keyvaluestorage/dist/index.es.js
var x = "idb-keyval";
var z = (i8 = {}) => {
  const t6 = i8.base && i8.base.length > 0 ? `${i8.base}:` : "", e10 = (s8) => t6 + s8;
  let n11;
  return i8.dbName && i8.storeName && (n11 = createStore(i8.dbName, i8.storeName)), { name: x, options: i8, async hasItem(s8) {
    return !(typeof await get(e10(s8), n11) > "u");
  }, async getItem(s8) {
    return await get(e10(s8), n11) ?? null;
  }, setItem(s8, a5) {
    return set(e10(s8), a5, n11);
  }, removeItem(s8) {
    return del(e10(s8), n11);
  }, getKeys() {
    return keys(n11);
  }, clear() {
    return clear(n11);
  } };
};
var D = "WALLET_CONNECT_V2_INDEXED_DB";
var E = "keyvaluestorage";
var _ = class {
  constructor() {
    this.indexedDb = createStorage({ driver: z({ dbName: D, storeName: E }) });
  }
  async getKeys() {
    return this.indexedDb.getKeys();
  }
  async getEntries() {
    return (await this.indexedDb.getItems(await this.indexedDb.getKeys())).map((t6) => [t6.key, t6.value]);
  }
  async getItem(t6) {
    const e10 = await this.indexedDb.getItem(t6);
    if (e10 !== null) return e10;
  }
  async setItem(t6, e10) {
    await this.indexedDb.setItem(t6, safeJsonStringify(e10));
  }
  async removeItem(t6) {
    await this.indexedDb.removeItem(t6);
  }
};
var l2 = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
var c = { exports: {} };
(function() {
  let i8;
  function t6() {
  }
  i8 = t6, i8.prototype.getItem = function(e10) {
    return this.hasOwnProperty(e10) ? String(this[e10]) : null;
  }, i8.prototype.setItem = function(e10, n11) {
    this[e10] = String(n11);
  }, i8.prototype.removeItem = function(e10) {
    delete this[e10];
  }, i8.prototype.clear = function() {
    const e10 = this;
    Object.keys(e10).forEach(function(n11) {
      e10[n11] = void 0, delete e10[n11];
    });
  }, i8.prototype.key = function(e10) {
    return e10 = e10 || 0, Object.keys(this)[e10];
  }, i8.prototype.__defineGetter__("length", function() {
    return Object.keys(this).length;
  }), typeof l2 < "u" && l2.localStorage ? c.exports = l2.localStorage : typeof window < "u" && window.localStorage ? c.exports = window.localStorage : c.exports = new t6();
})();
function k(i8) {
  var t6;
  return [i8[0], safeJsonParse((t6 = i8[1]) != null ? t6 : "")];
}
var K = class {
  constructor() {
    this.localStorage = c.exports;
  }
  async getKeys() {
    return Object.keys(this.localStorage);
  }
  async getEntries() {
    return Object.entries(this.localStorage).map(k);
  }
  async getItem(t6) {
    const e10 = this.localStorage.getItem(t6);
    if (e10 !== null) return safeJsonParse(e10);
  }
  async setItem(t6, e10) {
    this.localStorage.setItem(t6, safeJsonStringify(e10));
  }
  async removeItem(t6) {
    this.localStorage.removeItem(t6);
  }
};
var N = "wc_storage_version";
var y = 1;
var O = async (i8, t6, e10) => {
  const n11 = N, s8 = await t6.getItem(n11);
  if (s8 && s8 >= y) {
    e10(t6);
    return;
  }
  const a5 = await i8.getKeys();
  if (!a5.length) {
    e10(t6);
    return;
  }
  const m4 = [];
  for (; a5.length; ) {
    const r6 = a5.shift();
    if (!r6) continue;
    const o10 = r6.toLowerCase();
    if (o10.includes("wc@") || o10.includes("walletconnect") || o10.includes("wc_") || o10.includes("wallet_connect")) {
      const f6 = await i8.getItem(r6);
      await t6.setItem(r6, f6), m4.push(r6);
    }
  }
  await t6.setItem(n11, y), e10(t6), j(i8, m4);
};
var j = async (i8, t6) => {
  t6.length && t6.forEach(async (e10) => {
    await i8.removeItem(e10);
  });
};
var h = class {
  constructor() {
    this.initialized = false, this.setInitialized = (e10) => {
      this.storage = e10, this.initialized = true;
    };
    const t6 = new K();
    this.storage = t6;
    try {
      const e10 = new _();
      O(t6, e10, this.setInitialized);
    } catch {
      this.initialized = true;
    }
  }
  async getKeys() {
    return await this.initialize(), this.storage.getKeys();
  }
  async getEntries() {
    return await this.initialize(), this.storage.getEntries();
  }
  async getItem(t6) {
    return await this.initialize(), this.storage.getItem(t6);
  }
  async setItem(t6, e10) {
    return await this.initialize(), this.storage.setItem(t6, e10);
  }
  async removeItem(t6) {
    return await this.initialize(), this.storage.removeItem(t6);
  }
  async initialize() {
    this.initialized || await new Promise((t6) => {
      const e10 = setInterval(() => {
        this.initialized && (clearInterval(e10), t6());
      }, 20);
    });
  }
};

// node_modules/@walletconnect/logger/dist/index.es.js
var import_pino = __toESM(require_browser());
var import_pino2 = __toESM(require_browser());
var c2 = { level: "info" };
var n2 = "custom_context";
var l3 = 1e3 * 1024;
var O2 = class {
  constructor(e10) {
    this.nodeValue = e10, this.sizeInBytes = new TextEncoder().encode(this.nodeValue).length, this.next = null;
  }
  get value() {
    return this.nodeValue;
  }
  get size() {
    return this.sizeInBytes;
  }
};
var d = class {
  constructor(e10) {
    this.head = null, this.tail = null, this.lengthInNodes = 0, this.maxSizeInBytes = e10, this.sizeInBytes = 0;
  }
  append(e10) {
    const t6 = new O2(e10);
    if (t6.size > this.maxSizeInBytes) throw new Error(`[LinkedList] Value too big to insert into list: ${e10} with size ${t6.size}`);
    for (; this.size + t6.size > this.maxSizeInBytes; ) this.shift();
    this.head ? (this.tail && (this.tail.next = t6), this.tail = t6) : (this.head = t6, this.tail = t6), this.lengthInNodes++, this.sizeInBytes += t6.size;
  }
  shift() {
    if (!this.head) return;
    const e10 = this.head;
    this.head = this.head.next, this.head || (this.tail = null), this.lengthInNodes--, this.sizeInBytes -= e10.size;
  }
  toArray() {
    const e10 = [];
    let t6 = this.head;
    for (; t6 !== null; ) e10.push(t6.value), t6 = t6.next;
    return e10;
  }
  get length() {
    return this.lengthInNodes;
  }
  get size() {
    return this.sizeInBytes;
  }
  toOrderedArray() {
    return Array.from(this);
  }
  [Symbol.iterator]() {
    let e10 = this.head;
    return { next: () => {
      if (!e10) return { done: true, value: null };
      const t6 = e10.value;
      return e10 = e10.next, { done: false, value: t6 };
    } };
  }
};
var L = class {
  constructor(e10, t6 = l3) {
    this.level = e10 ?? "error", this.levelValue = import_pino.levels.values[this.level], this.MAX_LOG_SIZE_IN_BYTES = t6, this.logs = new d(this.MAX_LOG_SIZE_IN_BYTES);
  }
  forwardToConsole(e10, t6) {
    t6 === import_pino.levels.values.error ? console.error(e10) : t6 === import_pino.levels.values.warn ? console.warn(e10) : t6 === import_pino.levels.values.debug ? console.debug(e10) : t6 === import_pino.levels.values.trace ? console.trace(e10) : console.log(e10);
  }
  appendToLogs(e10) {
    this.logs.append(safeJsonStringify({ timestamp: (/* @__PURE__ */ new Date()).toISOString(), log: e10 }));
    const t6 = typeof e10 == "string" ? JSON.parse(e10).level : e10.level;
    t6 >= this.levelValue && this.forwardToConsole(e10, t6);
  }
  getLogs() {
    return this.logs;
  }
  clearLogs() {
    this.logs = new d(this.MAX_LOG_SIZE_IN_BYTES);
  }
  getLogArray() {
    return Array.from(this.logs);
  }
  logsToBlob(e10) {
    const t6 = this.getLogArray();
    return t6.push(safeJsonStringify({ extraMetadata: e10 })), new Blob(t6, { type: "application/json" });
  }
};
var m = class {
  constructor(e10, t6 = l3) {
    this.baseChunkLogger = new L(e10, t6);
  }
  write(e10) {
    this.baseChunkLogger.appendToLogs(e10);
  }
  getLogs() {
    return this.baseChunkLogger.getLogs();
  }
  clearLogs() {
    this.baseChunkLogger.clearLogs();
  }
  getLogArray() {
    return this.baseChunkLogger.getLogArray();
  }
  logsToBlob(e10) {
    return this.baseChunkLogger.logsToBlob(e10);
  }
  downloadLogsBlobInBrowser(e10) {
    const t6 = URL.createObjectURL(this.logsToBlob(e10)), o10 = document.createElement("a");
    o10.href = t6, o10.download = `walletconnect-logs-${(/* @__PURE__ */ new Date()).toISOString()}.txt`, document.body.appendChild(o10), o10.click(), document.body.removeChild(o10), URL.revokeObjectURL(t6);
  }
};
var B = class {
  constructor(e10, t6 = l3) {
    this.baseChunkLogger = new L(e10, t6);
  }
  write(e10) {
    this.baseChunkLogger.appendToLogs(e10);
  }
  getLogs() {
    return this.baseChunkLogger.getLogs();
  }
  clearLogs() {
    this.baseChunkLogger.clearLogs();
  }
  getLogArray() {
    return this.baseChunkLogger.getLogArray();
  }
  logsToBlob(e10) {
    return this.baseChunkLogger.logsToBlob(e10);
  }
};
var x2 = Object.defineProperty;
var S = Object.defineProperties;
var _2 = Object.getOwnPropertyDescriptors;
var p = Object.getOwnPropertySymbols;
var T = Object.prototype.hasOwnProperty;
var z2 = Object.prototype.propertyIsEnumerable;
var f = (r6, e10, t6) => e10 in r6 ? x2(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var i2 = (r6, e10) => {
  for (var t6 in e10 || (e10 = {})) T.call(e10, t6) && f(r6, t6, e10[t6]);
  if (p) for (var t6 of p(e10)) z2.call(e10, t6) && f(r6, t6, e10[t6]);
  return r6;
};
var g = (r6, e10) => S(r6, _2(e10));
function k2(r6) {
  return g(i2({}, r6), { level: r6?.level || c2.level });
}
function v(r6, e10 = n2) {
  return r6[e10] || "";
}
function b(r6, e10, t6 = n2) {
  return r6[t6] = e10, r6;
}
function y2(r6, e10 = n2) {
  let t6 = "";
  return typeof r6.bindings > "u" ? t6 = v(r6, e10) : t6 = r6.bindings().context || "", t6;
}
function w(r6, e10, t6 = n2) {
  const o10 = y2(r6, t6);
  return o10.trim() ? `${o10}/${e10}` : e10;
}
function E2(r6, e10, t6 = n2) {
  const o10 = w(r6, e10, t6), a5 = r6.child({ context: o10 });
  return b(a5, o10, t6);
}
function C(r6) {
  var e10, t6;
  const o10 = new m((e10 = r6.opts) == null ? void 0 : e10.level, r6.maxSizeInBytes);
  return { logger: (0, import_pino.default)(g(i2({}, r6.opts), { level: "trace", browser: g(i2({}, (t6 = r6.opts) == null ? void 0 : t6.browser), { write: (a5) => o10.write(a5) }) })), chunkLoggerController: o10 };
}
function I(r6) {
  var e10;
  const t6 = new B((e10 = r6.opts) == null ? void 0 : e10.level, r6.maxSizeInBytes);
  return { logger: (0, import_pino.default)(g(i2({}, r6.opts), { level: "trace" }), t6), chunkLoggerController: t6 };
}
function A(r6) {
  return typeof r6.loggerOverride < "u" && typeof r6.loggerOverride != "string" ? { logger: r6.loggerOverride, chunkLoggerController: null } : typeof window < "u" ? C(r6) : I(r6);
}

// node_modules/@walletconnect/types/dist/index.es.js
var import_events4 = __toESM(require_events());
var a2 = Object.defineProperty;
var u = (e10, s8, r6) => s8 in e10 ? a2(e10, s8, { enumerable: true, configurable: true, writable: true, value: r6 }) : e10[s8] = r6;
var c3 = (e10, s8, r6) => u(e10, typeof s8 != "symbol" ? s8 + "" : s8, r6);
var h3 = class extends IEvents {
  constructor(s8) {
    super(), this.opts = s8, c3(this, "protocol", "wc"), c3(this, "version", 2);
  }
};
var p2 = Object.defineProperty;
var b2 = (e10, s8, r6) => s8 in e10 ? p2(e10, s8, { enumerable: true, configurable: true, writable: true, value: r6 }) : e10[s8] = r6;
var v2 = (e10, s8, r6) => b2(e10, typeof s8 != "symbol" ? s8 + "" : s8, r6);
var I2 = class extends IEvents {
  constructor(s8, r6) {
    super(), this.core = s8, this.logger = r6, v2(this, "records", /* @__PURE__ */ new Map());
  }
};
var y3 = class {
  constructor(s8, r6) {
    this.logger = s8, this.core = r6;
  }
};
var m2 = class extends IEvents {
  constructor(s8, r6) {
    super(), this.relayer = s8, this.logger = r6;
  }
};
var d2 = class extends IEvents {
  constructor(s8) {
    super();
  }
};
var f2 = class {
  constructor(s8, r6, t6, q2) {
    this.core = s8, this.logger = r6, this.name = t6;
  }
};
var P = class extends IEvents {
  constructor(s8, r6) {
    super(), this.relayer = s8, this.logger = r6;
  }
};
var S2 = class extends IEvents {
  constructor(s8, r6) {
    super(), this.core = s8, this.logger = r6;
  }
};
var M = class {
  constructor(s8, r6, t6) {
    this.core = s8, this.logger = r6, this.store = t6;
  }
};
var O3 = class {
  constructor(s8, r6) {
    this.projectId = s8, this.logger = r6;
  }
};
var R = class {
  constructor(s8, r6, t6) {
    this.core = s8, this.logger = r6, this.telemetryEnabled = t6;
  }
};
var T2 = Object.defineProperty;
var k3 = (e10, s8, r6) => s8 in e10 ? T2(e10, s8, { enumerable: true, configurable: true, writable: true, value: r6 }) : e10[s8] = r6;
var i3 = (e10, s8, r6) => k3(e10, typeof s8 != "symbol" ? s8 + "" : s8, r6);
var J = class {
  constructor(s8) {
    this.opts = s8, i3(this, "protocol", "wc"), i3(this, "version", 2);
  }
};
var V = class {
  constructor(s8) {
    this.client = s8;
  }
};

// node_modules/@walletconnect/core/dist/index.es.js
var import_time4 = __toESM(require_cjs());

// node_modules/@walletconnect/relay-auth/dist/index.es.js
var import_time2 = __toESM(require_cjs());
function En(t6) {
  return t6 instanceof Uint8Array || ArrayBuffer.isView(t6) && t6.constructor.name === "Uint8Array";
}
function fe(t6, ...e10) {
  if (!En(t6)) throw new Error("Uint8Array expected");
  if (e10.length > 0 && !e10.includes(t6.length)) throw new Error("Uint8Array expected of length " + e10 + ", got length=" + t6.length);
}
function De(t6, e10 = true) {
  if (t6.destroyed) throw new Error("Hash instance has been destroyed");
  if (e10 && t6.finished) throw new Error("Hash#digest() has already been called");
}
function gn(t6, e10) {
  fe(t6);
  const n11 = e10.outputLen;
  if (t6.length < n11) throw new Error("digestInto() expects output buffer of length at least " + n11);
}
var it = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
var _t = (t6) => new DataView(t6.buffer, t6.byteOffset, t6.byteLength);
function yn(t6) {
  if (typeof t6 != "string") throw new Error("utf8ToBytes expected string, got " + typeof t6);
  return new Uint8Array(new TextEncoder().encode(t6));
}
function de(t6) {
  return typeof t6 == "string" && (t6 = yn(t6)), fe(t6), t6;
}
var xn = class {
  clone() {
    return this._cloneInto();
  }
};
function Bn(t6) {
  const e10 = (r6) => t6().update(de(r6)).digest(), n11 = t6();
  return e10.outputLen = n11.outputLen, e10.blockLen = n11.blockLen, e10.create = () => t6(), e10;
}
function he(t6 = 32) {
  if (it && typeof it.getRandomValues == "function") return it.getRandomValues(new Uint8Array(t6));
  if (it && typeof it.randomBytes == "function") return it.randomBytes(t6);
  throw new Error("crypto.getRandomValues must be defined");
}
function Cn(t6, e10, n11, r6) {
  if (typeof t6.setBigUint64 == "function") return t6.setBigUint64(e10, n11, r6);
  const o10 = BigInt(32), s8 = BigInt(4294967295), a5 = Number(n11 >> o10 & s8), u4 = Number(n11 & s8), i8 = r6 ? 4 : 0, D3 = r6 ? 0 : 4;
  t6.setUint32(e10 + i8, a5, r6), t6.setUint32(e10 + D3, u4, r6);
}
var An = class extends xn {
  constructor(e10, n11, r6, o10) {
    super(), this.blockLen = e10, this.outputLen = n11, this.padOffset = r6, this.isLE = o10, this.finished = false, this.length = 0, this.pos = 0, this.destroyed = false, this.buffer = new Uint8Array(e10), this.view = _t(this.buffer);
  }
  update(e10) {
    De(this);
    const { view: n11, buffer: r6, blockLen: o10 } = this;
    e10 = de(e10);
    const s8 = e10.length;
    for (let a5 = 0; a5 < s8; ) {
      const u4 = Math.min(o10 - this.pos, s8 - a5);
      if (u4 === o10) {
        const i8 = _t(e10);
        for (; o10 <= s8 - a5; a5 += o10) this.process(i8, a5);
        continue;
      }
      r6.set(e10.subarray(a5, a5 + u4), this.pos), this.pos += u4, a5 += u4, this.pos === o10 && (this.process(n11, 0), this.pos = 0);
    }
    return this.length += e10.length, this.roundClean(), this;
  }
  digestInto(e10) {
    De(this), gn(e10, this), this.finished = true;
    const { buffer: n11, view: r6, blockLen: o10, isLE: s8 } = this;
    let { pos: a5 } = this;
    n11[a5++] = 128, this.buffer.subarray(a5).fill(0), this.padOffset > o10 - a5 && (this.process(r6, 0), a5 = 0);
    for (let l12 = a5; l12 < o10; l12++) n11[l12] = 0;
    Cn(r6, o10 - 8, BigInt(this.length * 8), s8), this.process(r6, 0);
    const u4 = _t(e10), i8 = this.outputLen;
    if (i8 % 4) throw new Error("_sha2: outputLen should be aligned to 32bit");
    const D3 = i8 / 4, c9 = this.get();
    if (D3 > c9.length) throw new Error("_sha2: outputLen bigger than state");
    for (let l12 = 0; l12 < D3; l12++) u4.setUint32(4 * l12, c9[l12], s8);
  }
  digest() {
    const { buffer: e10, outputLen: n11 } = this;
    this.digestInto(e10);
    const r6 = e10.slice(0, n11);
    return this.destroy(), r6;
  }
  _cloneInto(e10) {
    e10 || (e10 = new this.constructor()), e10.set(...this.get());
    const { blockLen: n11, buffer: r6, length: o10, finished: s8, destroyed: a5, pos: u4 } = this;
    return e10.length = o10, e10.pos = u4, e10.finished = s8, e10.destroyed = a5, o10 % n11 && e10.buffer.set(r6), e10;
  }
};
var wt = BigInt(2 ** 32 - 1);
var St = BigInt(32);
function le(t6, e10 = false) {
  return e10 ? { h: Number(t6 & wt), l: Number(t6 >> St & wt) } : { h: Number(t6 >> St & wt) | 0, l: Number(t6 & wt) | 0 };
}
function mn(t6, e10 = false) {
  let n11 = new Uint32Array(t6.length), r6 = new Uint32Array(t6.length);
  for (let o10 = 0; o10 < t6.length; o10++) {
    const { h: s8, l: a5 } = le(t6[o10], e10);
    [n11[o10], r6[o10]] = [s8, a5];
  }
  return [n11, r6];
}
var _n = (t6, e10) => BigInt(t6 >>> 0) << St | BigInt(e10 >>> 0);
var Sn = (t6, e10, n11) => t6 >>> n11;
var vn = (t6, e10, n11) => t6 << 32 - n11 | e10 >>> n11;
var In = (t6, e10, n11) => t6 >>> n11 | e10 << 32 - n11;
var Un = (t6, e10, n11) => t6 << 32 - n11 | e10 >>> n11;
var Tn = (t6, e10, n11) => t6 << 64 - n11 | e10 >>> n11 - 32;
var Fn = (t6, e10, n11) => t6 >>> n11 - 32 | e10 << 64 - n11;
var Nn = (t6, e10) => e10;
var Ln = (t6, e10) => t6;
var On = (t6, e10, n11) => t6 << n11 | e10 >>> 32 - n11;
var Hn = (t6, e10, n11) => e10 << n11 | t6 >>> 32 - n11;
var zn = (t6, e10, n11) => e10 << n11 - 32 | t6 >>> 64 - n11;
var Mn = (t6, e10, n11) => t6 << n11 - 32 | e10 >>> 64 - n11;
function qn(t6, e10, n11, r6) {
  const o10 = (e10 >>> 0) + (r6 >>> 0);
  return { h: t6 + n11 + (o10 / 2 ** 32 | 0) | 0, l: o10 | 0 };
}
var $n = (t6, e10, n11) => (t6 >>> 0) + (e10 >>> 0) + (n11 >>> 0);
var kn = (t6, e10, n11, r6) => e10 + n11 + r6 + (t6 / 2 ** 32 | 0) | 0;
var Rn = (t6, e10, n11, r6) => (t6 >>> 0) + (e10 >>> 0) + (n11 >>> 0) + (r6 >>> 0);
var jn = (t6, e10, n11, r6, o10) => e10 + n11 + r6 + o10 + (t6 / 2 ** 32 | 0) | 0;
var Zn = (t6, e10, n11, r6, o10) => (t6 >>> 0) + (e10 >>> 0) + (n11 >>> 0) + (r6 >>> 0) + (o10 >>> 0);
var Gn = (t6, e10, n11, r6, o10, s8) => e10 + n11 + r6 + o10 + s8 + (t6 / 2 ** 32 | 0) | 0;
var x3 = { fromBig: le, split: mn, toBig: _n, shrSH: Sn, shrSL: vn, rotrSH: In, rotrSL: Un, rotrBH: Tn, rotrBL: Fn, rotr32H: Nn, rotr32L: Ln, rotlSH: On, rotlSL: Hn, rotlBH: zn, rotlBL: Mn, add: qn, add3L: $n, add3H: kn, add4L: Rn, add4H: jn, add5H: Gn, add5L: Zn };
var [Vn, Yn] = (() => x3.split(["0x428a2f98d728ae22", "0x7137449123ef65cd", "0xb5c0fbcfec4d3b2f", "0xe9b5dba58189dbbc", "0x3956c25bf348b538", "0x59f111f1b605d019", "0x923f82a4af194f9b", "0xab1c5ed5da6d8118", "0xd807aa98a3030242", "0x12835b0145706fbe", "0x243185be4ee4b28c", "0x550c7dc3d5ffb4e2", "0x72be5d74f27b896f", "0x80deb1fe3b1696b1", "0x9bdc06a725c71235", "0xc19bf174cf692694", "0xe49b69c19ef14ad2", "0xefbe4786384f25e3", "0x0fc19dc68b8cd5b5", "0x240ca1cc77ac9c65", "0x2de92c6f592b0275", "0x4a7484aa6ea6e483", "0x5cb0a9dcbd41fbd4", "0x76f988da831153b5", "0x983e5152ee66dfab", "0xa831c66d2db43210", "0xb00327c898fb213f", "0xbf597fc7beef0ee4", "0xc6e00bf33da88fc2", "0xd5a79147930aa725", "0x06ca6351e003826f", "0x142929670a0e6e70", "0x27b70a8546d22ffc", "0x2e1b21385c26c926", "0x4d2c6dfc5ac42aed", "0x53380d139d95b3df", "0x650a73548baf63de", "0x766a0abb3c77b2a8", "0x81c2c92e47edaee6", "0x92722c851482353b", "0xa2bfe8a14cf10364", "0xa81a664bbc423001", "0xc24b8b70d0f89791", "0xc76c51a30654be30", "0xd192e819d6ef5218", "0xd69906245565a910", "0xf40e35855771202a", "0x106aa07032bbd1b8", "0x19a4c116b8d2d0c8", "0x1e376c085141ab53", "0x2748774cdf8eeb99", "0x34b0bcb5e19b48a8", "0x391c0cb3c5c95a63", "0x4ed8aa4ae3418acb", "0x5b9cca4f7763e373", "0x682e6ff3d6b2b8a3", "0x748f82ee5defb2fc", "0x78a5636f43172f60", "0x84c87814a1f0ab72", "0x8cc702081a6439ec", "0x90befffa23631e28", "0xa4506cebde82bde9", "0xbef9a3f7b2c67915", "0xc67178f2e372532b", "0xca273eceea26619c", "0xd186b8c721c0c207", "0xeada7dd6cde0eb1e", "0xf57d4f7fee6ed178", "0x06f067aa72176fba", "0x0a637dc5a2c898a6", "0x113f9804bef90dae", "0x1b710b35131c471b", "0x28db77f523047d84", "0x32caab7b40c72493", "0x3c9ebe0a15c9bebc", "0x431d67c49c100d4c", "0x4cc5d4becb3e42b6", "0x597f299cfc657e2a", "0x5fcb6fab3ad6faec", "0x6c44198c4a475817"].map((t6) => BigInt(t6))))();
var P2 = new Uint32Array(80);
var Q = new Uint32Array(80);
var Jn = class extends An {
  constructor() {
    super(128, 64, 16, false), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  get() {
    const { Ah: e10, Al: n11, Bh: r6, Bl: o10, Ch: s8, Cl: a5, Dh: u4, Dl: i8, Eh: D3, El: c9, Fh: l12, Fl: p5, Gh: w5, Gl: h8, Hh: g4, Hl: S6 } = this;
    return [e10, n11, r6, o10, s8, a5, u4, i8, D3, c9, l12, p5, w5, h8, g4, S6];
  }
  set(e10, n11, r6, o10, s8, a5, u4, i8, D3, c9, l12, p5, w5, h8, g4, S6) {
    this.Ah = e10 | 0, this.Al = n11 | 0, this.Bh = r6 | 0, this.Bl = o10 | 0, this.Ch = s8 | 0, this.Cl = a5 | 0, this.Dh = u4 | 0, this.Dl = i8 | 0, this.Eh = D3 | 0, this.El = c9 | 0, this.Fh = l12 | 0, this.Fl = p5 | 0, this.Gh = w5 | 0, this.Gl = h8 | 0, this.Hh = g4 | 0, this.Hl = S6 | 0;
  }
  process(e10, n11) {
    for (let d6 = 0; d6 < 16; d6++, n11 += 4) P2[d6] = e10.getUint32(n11), Q[d6] = e10.getUint32(n11 += 4);
    for (let d6 = 16; d6 < 80; d6++) {
      const m4 = P2[d6 - 15] | 0, F3 = Q[d6 - 15] | 0, q2 = x3.rotrSH(m4, F3, 1) ^ x3.rotrSH(m4, F3, 8) ^ x3.shrSH(m4, F3, 7), z5 = x3.rotrSL(m4, F3, 1) ^ x3.rotrSL(m4, F3, 8) ^ x3.shrSL(m4, F3, 7), I4 = P2[d6 - 2] | 0, O5 = Q[d6 - 2] | 0, ot2 = x3.rotrSH(I4, O5, 19) ^ x3.rotrBH(I4, O5, 61) ^ x3.shrSH(I4, O5, 6), tt3 = x3.rotrSL(I4, O5, 19) ^ x3.rotrBL(I4, O5, 61) ^ x3.shrSL(I4, O5, 6), st = x3.add4L(z5, tt3, Q[d6 - 7], Q[d6 - 16]), at2 = x3.add4H(st, q2, ot2, P2[d6 - 7], P2[d6 - 16]);
      P2[d6] = at2 | 0, Q[d6] = st | 0;
    }
    let { Ah: r6, Al: o10, Bh: s8, Bl: a5, Ch: u4, Cl: i8, Dh: D3, Dl: c9, Eh: l12, El: p5, Fh: w5, Fl: h8, Gh: g4, Gl: S6, Hh: v7, Hl: L4 } = this;
    for (let d6 = 0; d6 < 80; d6++) {
      const m4 = x3.rotrSH(l12, p5, 14) ^ x3.rotrSH(l12, p5, 18) ^ x3.rotrBH(l12, p5, 41), F3 = x3.rotrSL(l12, p5, 14) ^ x3.rotrSL(l12, p5, 18) ^ x3.rotrBL(l12, p5, 41), q2 = l12 & w5 ^ ~l12 & g4, z5 = p5 & h8 ^ ~p5 & S6, I4 = x3.add5L(L4, F3, z5, Yn[d6], Q[d6]), O5 = x3.add5H(I4, v7, m4, q2, Vn[d6], P2[d6]), ot2 = I4 | 0, tt3 = x3.rotrSH(r6, o10, 28) ^ x3.rotrBH(r6, o10, 34) ^ x3.rotrBH(r6, o10, 39), st = x3.rotrSL(r6, o10, 28) ^ x3.rotrBL(r6, o10, 34) ^ x3.rotrBL(r6, o10, 39), at2 = r6 & s8 ^ r6 & u4 ^ s8 & u4, Ct3 = o10 & a5 ^ o10 & i8 ^ a5 & i8;
      v7 = g4 | 0, L4 = S6 | 0, g4 = w5 | 0, S6 = h8 | 0, w5 = l12 | 0, h8 = p5 | 0, { h: l12, l: p5 } = x3.add(D3 | 0, c9 | 0, O5 | 0, ot2 | 0), D3 = u4 | 0, c9 = i8 | 0, u4 = s8 | 0, i8 = a5 | 0, s8 = r6 | 0, a5 = o10 | 0;
      const At3 = x3.add3L(ot2, st, Ct3);
      r6 = x3.add3H(At3, O5, tt3, at2), o10 = At3 | 0;
    }
    ({ h: r6, l: o10 } = x3.add(this.Ah | 0, this.Al | 0, r6 | 0, o10 | 0)), { h: s8, l: a5 } = x3.add(this.Bh | 0, this.Bl | 0, s8 | 0, a5 | 0), { h: u4, l: i8 } = x3.add(this.Ch | 0, this.Cl | 0, u4 | 0, i8 | 0), { h: D3, l: c9 } = x3.add(this.Dh | 0, this.Dl | 0, D3 | 0, c9 | 0), { h: l12, l: p5 } = x3.add(this.Eh | 0, this.El | 0, l12 | 0, p5 | 0), { h: w5, l: h8 } = x3.add(this.Fh | 0, this.Fl | 0, w5 | 0, h8 | 0), { h: g4, l: S6 } = x3.add(this.Gh | 0, this.Gl | 0, g4 | 0, S6 | 0), { h: v7, l: L4 } = x3.add(this.Hh | 0, this.Hl | 0, v7 | 0, L4 | 0), this.set(r6, o10, s8, a5, u4, i8, D3, c9, l12, p5, w5, h8, g4, S6, v7, L4);
  }
  roundClean() {
    P2.fill(0), Q.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
var Kn = Bn(() => new Jn());
var vt = BigInt(0);
var be = BigInt(1);
var Wn = BigInt(2);
function It(t6) {
  return t6 instanceof Uint8Array || ArrayBuffer.isView(t6) && t6.constructor.name === "Uint8Array";
}
function Ut(t6) {
  if (!It(t6)) throw new Error("Uint8Array expected");
}
function Tt(t6, e10) {
  if (typeof e10 != "boolean") throw new Error(t6 + " boolean expected, got " + e10);
}
var Xn = Array.from({ length: 256 }, (t6, e10) => e10.toString(16).padStart(2, "0"));
function Ft(t6) {
  Ut(t6);
  let e10 = "";
  for (let n11 = 0; n11 < t6.length; n11++) e10 += Xn[t6[n11]];
  return e10;
}
function pe(t6) {
  if (typeof t6 != "string") throw new Error("hex string expected, got " + typeof t6);
  return t6 === "" ? vt : BigInt("0x" + t6);
}
var K2 = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
function we(t6) {
  if (t6 >= K2._0 && t6 <= K2._9) return t6 - K2._0;
  if (t6 >= K2.A && t6 <= K2.F) return t6 - (K2.A - 10);
  if (t6 >= K2.a && t6 <= K2.f) return t6 - (K2.a - 10);
}
function Ee(t6) {
  if (typeof t6 != "string") throw new Error("hex string expected, got " + typeof t6);
  const e10 = t6.length, n11 = e10 / 2;
  if (e10 % 2) throw new Error("hex string expected, got unpadded hex of length " + e10);
  const r6 = new Uint8Array(n11);
  for (let o10 = 0, s8 = 0; o10 < n11; o10++, s8 += 2) {
    const a5 = we(t6.charCodeAt(s8)), u4 = we(t6.charCodeAt(s8 + 1));
    if (a5 === void 0 || u4 === void 0) {
      const i8 = t6[s8] + t6[s8 + 1];
      throw new Error('hex string expected, got non-hex character "' + i8 + '" at index ' + s8);
    }
    r6[o10] = a5 * 16 + u4;
  }
  return r6;
}
function Pn(t6) {
  return pe(Ft(t6));
}
function Et(t6) {
  return Ut(t6), pe(Ft(Uint8Array.from(t6).reverse()));
}
function ge(t6, e10) {
  return Ee(t6.toString(16).padStart(e10 * 2, "0"));
}
function Nt(t6, e10) {
  return ge(t6, e10).reverse();
}
function W(t6, e10, n11) {
  let r6;
  if (typeof e10 == "string") try {
    r6 = Ee(e10);
  } catch (s8) {
    throw new Error(t6 + " must be hex string or Uint8Array, cause: " + s8);
  }
  else if (It(e10)) r6 = Uint8Array.from(e10);
  else throw new Error(t6 + " must be hex string or Uint8Array");
  const o10 = r6.length;
  if (typeof n11 == "number" && o10 !== n11) throw new Error(t6 + " of length " + n11 + " expected, got " + o10);
  return r6;
}
function ye(...t6) {
  let e10 = 0;
  for (let r6 = 0; r6 < t6.length; r6++) {
    const o10 = t6[r6];
    Ut(o10), e10 += o10.length;
  }
  const n11 = new Uint8Array(e10);
  for (let r6 = 0, o10 = 0; r6 < t6.length; r6++) {
    const s8 = t6[r6];
    n11.set(s8, o10), o10 += s8.length;
  }
  return n11;
}
var Lt = (t6) => typeof t6 == "bigint" && vt <= t6;
function Qn(t6, e10, n11) {
  return Lt(t6) && Lt(e10) && Lt(n11) && e10 <= t6 && t6 < n11;
}
function ft(t6, e10, n11, r6) {
  if (!Qn(e10, n11, r6)) throw new Error("expected valid " + t6 + ": " + n11 + " <= n < " + r6 + ", got " + e10);
}
function tr(t6) {
  let e10;
  for (e10 = 0; t6 > vt; t6 >>= be, e10 += 1) ;
  return e10;
}
var er = (t6) => (Wn << BigInt(t6 - 1)) - be;
var nr = { bigint: (t6) => typeof t6 == "bigint", function: (t6) => typeof t6 == "function", boolean: (t6) => typeof t6 == "boolean", string: (t6) => typeof t6 == "string", stringOrUint8Array: (t6) => typeof t6 == "string" || It(t6), isSafeInteger: (t6) => Number.isSafeInteger(t6), array: (t6) => Array.isArray(t6), field: (t6, e10) => e10.Fp.isValid(t6), hash: (t6) => typeof t6 == "function" && Number.isSafeInteger(t6.outputLen) };
function Ot(t6, e10, n11 = {}) {
  const r6 = (o10, s8, a5) => {
    const u4 = nr[s8];
    if (typeof u4 != "function") throw new Error("invalid validator function");
    const i8 = t6[o10];
    if (!(a5 && i8 === void 0) && !u4(i8, t6)) throw new Error("param " + String(o10) + " is invalid. Expected " + s8 + ", got " + i8);
  };
  for (const [o10, s8] of Object.entries(e10)) r6(o10, s8, false);
  for (const [o10, s8] of Object.entries(n11)) r6(o10, s8, true);
  return t6;
}
function xe(t6) {
  const e10 = /* @__PURE__ */ new WeakMap();
  return (n11, ...r6) => {
    const o10 = e10.get(n11);
    if (o10 !== void 0) return o10;
    const s8 = t6(n11, ...r6);
    return e10.set(n11, s8), s8;
  };
}
var M2 = BigInt(0);
var N2 = BigInt(1);
var nt = BigInt(2);
var rr = BigInt(3);
var Ht = BigInt(4);
var Be = BigInt(5);
var Ce = BigInt(8);
function H(t6, e10) {
  const n11 = t6 % e10;
  return n11 >= M2 ? n11 : e10 + n11;
}
function or(t6, e10, n11) {
  if (e10 < M2) throw new Error("invalid exponent, negatives unsupported");
  if (n11 <= M2) throw new Error("invalid modulus");
  if (n11 === N2) return M2;
  let r6 = N2;
  for (; e10 > M2; ) e10 & N2 && (r6 = r6 * t6 % n11), t6 = t6 * t6 % n11, e10 >>= N2;
  return r6;
}
function J2(t6, e10, n11) {
  let r6 = t6;
  for (; e10-- > M2; ) r6 *= r6, r6 %= n11;
  return r6;
}
function Ae(t6, e10) {
  if (t6 === M2) throw new Error("invert: expected non-zero number");
  if (e10 <= M2) throw new Error("invert: expected positive modulus, got " + e10);
  let n11 = H(t6, e10), r6 = e10, o10 = M2, s8 = N2;
  for (; n11 !== M2; ) {
    const u4 = r6 / n11, i8 = r6 % n11, D3 = o10 - s8 * u4;
    r6 = n11, n11 = i8, o10 = s8, s8 = D3;
  }
  if (r6 !== N2) throw new Error("invert: does not exist");
  return H(o10, e10);
}
function sr(t6) {
  const e10 = (t6 - N2) / nt;
  let n11, r6, o10;
  for (n11 = t6 - N2, r6 = 0; n11 % nt === M2; n11 /= nt, r6++) ;
  for (o10 = nt; o10 < t6 && or(o10, e10, t6) !== t6 - N2; o10++) if (o10 > 1e3) throw new Error("Cannot find square root: likely non-prime P");
  if (r6 === 1) {
    const a5 = (t6 + N2) / Ht;
    return function(i8, D3) {
      const c9 = i8.pow(D3, a5);
      if (!i8.eql(i8.sqr(c9), D3)) throw new Error("Cannot find square root");
      return c9;
    };
  }
  const s8 = (n11 + N2) / nt;
  return function(u4, i8) {
    if (u4.pow(i8, e10) === u4.neg(u4.ONE)) throw new Error("Cannot find square root");
    let D3 = r6, c9 = u4.pow(u4.mul(u4.ONE, o10), n11), l12 = u4.pow(i8, s8), p5 = u4.pow(i8, n11);
    for (; !u4.eql(p5, u4.ONE); ) {
      if (u4.eql(p5, u4.ZERO)) return u4.ZERO;
      let w5 = 1;
      for (let g4 = u4.sqr(p5); w5 < D3 && !u4.eql(g4, u4.ONE); w5++) g4 = u4.sqr(g4);
      const h8 = u4.pow(c9, N2 << BigInt(D3 - w5 - 1));
      c9 = u4.sqr(h8), l12 = u4.mul(l12, h8), p5 = u4.mul(p5, c9), D3 = w5;
    }
    return l12;
  };
}
function ir(t6) {
  if (t6 % Ht === rr) {
    const e10 = (t6 + N2) / Ht;
    return function(r6, o10) {
      const s8 = r6.pow(o10, e10);
      if (!r6.eql(r6.sqr(s8), o10)) throw new Error("Cannot find square root");
      return s8;
    };
  }
  if (t6 % Ce === Be) {
    const e10 = (t6 - Be) / Ce;
    return function(r6, o10) {
      const s8 = r6.mul(o10, nt), a5 = r6.pow(s8, e10), u4 = r6.mul(o10, a5), i8 = r6.mul(r6.mul(u4, nt), a5), D3 = r6.mul(u4, r6.sub(i8, r6.ONE));
      if (!r6.eql(r6.sqr(D3), o10)) throw new Error("Cannot find square root");
      return D3;
    };
  }
  return sr(t6);
}
var ur = (t6, e10) => (H(t6, e10) & N2) === N2;
var cr = ["create", "isValid", "is0", "neg", "inv", "sqrt", "sqr", "eql", "add", "sub", "mul", "pow", "div", "addN", "subN", "mulN", "sqrN"];
function ar(t6) {
  const e10 = { ORDER: "bigint", MASK: "bigint", BYTES: "isSafeInteger", BITS: "isSafeInteger" }, n11 = cr.reduce((r6, o10) => (r6[o10] = "function", r6), e10);
  return Ot(t6, n11);
}
function fr(t6, e10, n11) {
  if (n11 < M2) throw new Error("invalid exponent, negatives unsupported");
  if (n11 === M2) return t6.ONE;
  if (n11 === N2) return e10;
  let r6 = t6.ONE, o10 = e10;
  for (; n11 > M2; ) n11 & N2 && (r6 = t6.mul(r6, o10)), o10 = t6.sqr(o10), n11 >>= N2;
  return r6;
}
function Dr(t6, e10) {
  const n11 = new Array(e10.length), r6 = e10.reduce((s8, a5, u4) => t6.is0(a5) ? s8 : (n11[u4] = s8, t6.mul(s8, a5)), t6.ONE), o10 = t6.inv(r6);
  return e10.reduceRight((s8, a5, u4) => t6.is0(a5) ? s8 : (n11[u4] = t6.mul(s8, n11[u4]), t6.mul(s8, a5)), o10), n11;
}
function me(t6, e10) {
  const n11 = e10 !== void 0 ? e10 : t6.toString(2).length, r6 = Math.ceil(n11 / 8);
  return { nBitLength: n11, nByteLength: r6 };
}
function _e(t6, e10, n11 = false, r6 = {}) {
  if (t6 <= M2) throw new Error("invalid field: expected ORDER > 0, got " + t6);
  const { nBitLength: o10, nByteLength: s8 } = me(t6, e10);
  if (s8 > 2048) throw new Error("invalid field: expected ORDER of <= 2048 bytes");
  let a5;
  const u4 = Object.freeze({ ORDER: t6, isLE: n11, BITS: o10, BYTES: s8, MASK: er(o10), ZERO: M2, ONE: N2, create: (i8) => H(i8, t6), isValid: (i8) => {
    if (typeof i8 != "bigint") throw new Error("invalid field element: expected bigint, got " + typeof i8);
    return M2 <= i8 && i8 < t6;
  }, is0: (i8) => i8 === M2, isOdd: (i8) => (i8 & N2) === N2, neg: (i8) => H(-i8, t6), eql: (i8, D3) => i8 === D3, sqr: (i8) => H(i8 * i8, t6), add: (i8, D3) => H(i8 + D3, t6), sub: (i8, D3) => H(i8 - D3, t6), mul: (i8, D3) => H(i8 * D3, t6), pow: (i8, D3) => fr(u4, i8, D3), div: (i8, D3) => H(i8 * Ae(D3, t6), t6), sqrN: (i8) => i8 * i8, addN: (i8, D3) => i8 + D3, subN: (i8, D3) => i8 - D3, mulN: (i8, D3) => i8 * D3, inv: (i8) => Ae(i8, t6), sqrt: r6.sqrt || ((i8) => (a5 || (a5 = ir(t6)), a5(u4, i8))), invertBatch: (i8) => Dr(u4, i8), cmov: (i8, D3, c9) => c9 ? D3 : i8, toBytes: (i8) => n11 ? Nt(i8, s8) : ge(i8, s8), fromBytes: (i8) => {
    if (i8.length !== s8) throw new Error("Field.fromBytes: expected " + s8 + " bytes, got " + i8.length);
    return n11 ? Et(i8) : Pn(i8);
  } });
  return Object.freeze(u4);
}
var Se = BigInt(0);
var gt = BigInt(1);
function zt(t6, e10) {
  const n11 = e10.negate();
  return t6 ? n11 : e10;
}
function ve(t6, e10) {
  if (!Number.isSafeInteger(t6) || t6 <= 0 || t6 > e10) throw new Error("invalid window size, expected [1.." + e10 + "], got W=" + t6);
}
function Mt(t6, e10) {
  ve(t6, e10);
  const n11 = Math.ceil(e10 / t6) + 1, r6 = 2 ** (t6 - 1);
  return { windows: n11, windowSize: r6 };
}
function dr(t6, e10) {
  if (!Array.isArray(t6)) throw new Error("array expected");
  t6.forEach((n11, r6) => {
    if (!(n11 instanceof e10)) throw new Error("invalid point at index " + r6);
  });
}
function hr(t6, e10) {
  if (!Array.isArray(t6)) throw new Error("array of scalars expected");
  t6.forEach((n11, r6) => {
    if (!e10.isValid(n11)) throw new Error("invalid scalar at index " + r6);
  });
}
var qt = /* @__PURE__ */ new WeakMap();
var Ie = /* @__PURE__ */ new WeakMap();
function $t(t6) {
  return Ie.get(t6) || 1;
}
function lr(t6, e10) {
  return { constTimeNegate: zt, hasPrecomputes(n11) {
    return $t(n11) !== 1;
  }, unsafeLadder(n11, r6, o10 = t6.ZERO) {
    let s8 = n11;
    for (; r6 > Se; ) r6 & gt && (o10 = o10.add(s8)), s8 = s8.double(), r6 >>= gt;
    return o10;
  }, precomputeWindow(n11, r6) {
    const { windows: o10, windowSize: s8 } = Mt(r6, e10), a5 = [];
    let u4 = n11, i8 = u4;
    for (let D3 = 0; D3 < o10; D3++) {
      i8 = u4, a5.push(i8);
      for (let c9 = 1; c9 < s8; c9++) i8 = i8.add(u4), a5.push(i8);
      u4 = i8.double();
    }
    return a5;
  }, wNAF(n11, r6, o10) {
    const { windows: s8, windowSize: a5 } = Mt(n11, e10);
    let u4 = t6.ZERO, i8 = t6.BASE;
    const D3 = BigInt(2 ** n11 - 1), c9 = 2 ** n11, l12 = BigInt(n11);
    for (let p5 = 0; p5 < s8; p5++) {
      const w5 = p5 * a5;
      let h8 = Number(o10 & D3);
      o10 >>= l12, h8 > a5 && (h8 -= c9, o10 += gt);
      const g4 = w5, S6 = w5 + Math.abs(h8) - 1, v7 = p5 % 2 !== 0, L4 = h8 < 0;
      h8 === 0 ? i8 = i8.add(zt(v7, r6[g4])) : u4 = u4.add(zt(L4, r6[S6]));
    }
    return { p: u4, f: i8 };
  }, wNAFUnsafe(n11, r6, o10, s8 = t6.ZERO) {
    const { windows: a5, windowSize: u4 } = Mt(n11, e10), i8 = BigInt(2 ** n11 - 1), D3 = 2 ** n11, c9 = BigInt(n11);
    for (let l12 = 0; l12 < a5; l12++) {
      const p5 = l12 * u4;
      if (o10 === Se) break;
      let w5 = Number(o10 & i8);
      if (o10 >>= c9, w5 > u4 && (w5 -= D3, o10 += gt), w5 === 0) continue;
      let h8 = r6[p5 + Math.abs(w5) - 1];
      w5 < 0 && (h8 = h8.negate()), s8 = s8.add(h8);
    }
    return s8;
  }, getPrecomputes(n11, r6, o10) {
    let s8 = qt.get(r6);
    return s8 || (s8 = this.precomputeWindow(r6, n11), n11 !== 1 && qt.set(r6, o10(s8))), s8;
  }, wNAFCached(n11, r6, o10) {
    const s8 = $t(n11);
    return this.wNAF(s8, this.getPrecomputes(s8, n11, o10), r6);
  }, wNAFCachedUnsafe(n11, r6, o10, s8) {
    const a5 = $t(n11);
    return a5 === 1 ? this.unsafeLadder(n11, r6, s8) : this.wNAFUnsafe(a5, this.getPrecomputes(a5, n11, o10), r6, s8);
  }, setWindowSize(n11, r6) {
    ve(r6, e10), Ie.set(n11, r6), qt.delete(n11);
  } };
}
function br(t6, e10, n11, r6) {
  if (dr(n11, t6), hr(r6, e10), n11.length !== r6.length) throw new Error("arrays of points and scalars must have equal length");
  const o10 = t6.ZERO, s8 = tr(BigInt(n11.length)), a5 = s8 > 12 ? s8 - 3 : s8 > 4 ? s8 - 2 : s8 ? 2 : 1, u4 = (1 << a5) - 1, i8 = new Array(u4 + 1).fill(o10), D3 = Math.floor((e10.BITS - 1) / a5) * a5;
  let c9 = o10;
  for (let l12 = D3; l12 >= 0; l12 -= a5) {
    i8.fill(o10);
    for (let w5 = 0; w5 < r6.length; w5++) {
      const h8 = r6[w5], g4 = Number(h8 >> BigInt(l12) & BigInt(u4));
      i8[g4] = i8[g4].add(n11[w5]);
    }
    let p5 = o10;
    for (let w5 = i8.length - 1, h8 = o10; w5 > 0; w5--) h8 = h8.add(i8[w5]), p5 = p5.add(h8);
    if (c9 = c9.add(p5), l12 !== 0) for (let w5 = 0; w5 < a5; w5++) c9 = c9.double();
  }
  return c9;
}
function pr(t6) {
  return ar(t6.Fp), Ot(t6, { n: "bigint", h: "bigint", Gx: "field", Gy: "field" }, { nBitLength: "isSafeInteger", nByteLength: "isSafeInteger" }), Object.freeze({ ...me(t6.n, t6.nBitLength), ...t6, p: t6.Fp.ORDER });
}
var G = BigInt(0);
var j2 = BigInt(1);
var yt = BigInt(2);
var wr = BigInt(8);
var Er = { zip215: true };
function gr(t6) {
  const e10 = pr(t6);
  return Ot(t6, { hash: "function", a: "bigint", d: "bigint", randomBytes: "function" }, { adjustScalarBytes: "function", domain: "function", uvRatio: "function", mapToCurve: "function" }), Object.freeze({ ...e10 });
}
function yr(t6) {
  const e10 = gr(t6), { Fp: n11, n: r6, prehash: o10, hash: s8, randomBytes: a5, nByteLength: u4, h: i8 } = e10, D3 = yt << BigInt(u4 * 8) - j2, c9 = n11.create, l12 = _e(e10.n, e10.nBitLength), p5 = e10.uvRatio || ((y7, f6) => {
    try {
      return { isValid: true, value: n11.sqrt(y7 * n11.inv(f6)) };
    } catch {
      return { isValid: false, value: G };
    }
  }), w5 = e10.adjustScalarBytes || ((y7) => y7), h8 = e10.domain || ((y7, f6, b6) => {
    if (Tt("phflag", b6), f6.length || b6) throw new Error("Contexts/pre-hash are not supported");
    return y7;
  });
  function g4(y7, f6) {
    ft("coordinate " + y7, f6, G, D3);
  }
  function S6(y7) {
    if (!(y7 instanceof d6)) throw new Error("ExtendedPoint expected");
  }
  const v7 = xe((y7, f6) => {
    const { ex: b6, ey: E6, ez: B4 } = y7, C6 = y7.is0();
    f6 == null && (f6 = C6 ? wr : n11.inv(B4));
    const A4 = c9(b6 * f6), U3 = c9(E6 * f6), _4 = c9(B4 * f6);
    if (C6) return { x: G, y: j2 };
    if (_4 !== j2) throw new Error("invZ was invalid");
    return { x: A4, y: U3 };
  }), L4 = xe((y7) => {
    const { a: f6, d: b6 } = e10;
    if (y7.is0()) throw new Error("bad point: ZERO");
    const { ex: E6, ey: B4, ez: C6, et: A4 } = y7, U3 = c9(E6 * E6), _4 = c9(B4 * B4), T4 = c9(C6 * C6), $4 = c9(T4 * T4), R4 = c9(U3 * f6), V5 = c9(T4 * c9(R4 + _4)), Y3 = c9($4 + c9(b6 * c9(U3 * _4)));
    if (V5 !== Y3) throw new Error("bad point: equation left != right (1)");
    const Z3 = c9(E6 * B4), X2 = c9(C6 * A4);
    if (Z3 !== X2) throw new Error("bad point: equation left != right (2)");
    return true;
  });
  class d6 {
    constructor(f6, b6, E6, B4) {
      this.ex = f6, this.ey = b6, this.ez = E6, this.et = B4, g4("x", f6), g4("y", b6), g4("z", E6), g4("t", B4), Object.freeze(this);
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    static fromAffine(f6) {
      if (f6 instanceof d6) throw new Error("extended point not allowed");
      const { x: b6, y: E6 } = f6 || {};
      return g4("x", b6), g4("y", E6), new d6(b6, E6, j2, c9(b6 * E6));
    }
    static normalizeZ(f6) {
      const b6 = n11.invertBatch(f6.map((E6) => E6.ez));
      return f6.map((E6, B4) => E6.toAffine(b6[B4])).map(d6.fromAffine);
    }
    static msm(f6, b6) {
      return br(d6, l12, f6, b6);
    }
    _setWindowSize(f6) {
      q2.setWindowSize(this, f6);
    }
    assertValidity() {
      L4(this);
    }
    equals(f6) {
      S6(f6);
      const { ex: b6, ey: E6, ez: B4 } = this, { ex: C6, ey: A4, ez: U3 } = f6, _4 = c9(b6 * U3), T4 = c9(C6 * B4), $4 = c9(E6 * U3), R4 = c9(A4 * B4);
      return _4 === T4 && $4 === R4;
    }
    is0() {
      return this.equals(d6.ZERO);
    }
    negate() {
      return new d6(c9(-this.ex), this.ey, this.ez, c9(-this.et));
    }
    double() {
      const { a: f6 } = e10, { ex: b6, ey: E6, ez: B4 } = this, C6 = c9(b6 * b6), A4 = c9(E6 * E6), U3 = c9(yt * c9(B4 * B4)), _4 = c9(f6 * C6), T4 = b6 + E6, $4 = c9(c9(T4 * T4) - C6 - A4), R4 = _4 + A4, V5 = R4 - U3, Y3 = _4 - A4, Z3 = c9($4 * V5), X2 = c9(R4 * Y3), et2 = c9($4 * Y3), pt3 = c9(V5 * R4);
      return new d6(Z3, X2, pt3, et2);
    }
    add(f6) {
      S6(f6);
      const { a: b6, d: E6 } = e10, { ex: B4, ey: C6, ez: A4, et: U3 } = this, { ex: _4, ey: T4, ez: $4, et: R4 } = f6;
      if (b6 === BigInt(-1)) {
        const re3 = c9((C6 - B4) * (T4 + _4)), oe2 = c9((C6 + B4) * (T4 - _4)), mt3 = c9(oe2 - re3);
        if (mt3 === G) return this.double();
        const se3 = c9(A4 * yt * R4), ie3 = c9(U3 * yt * $4), ue3 = ie3 + se3, ce3 = oe2 + re3, ae3 = ie3 - se3, Dn2 = c9(ue3 * mt3), dn3 = c9(ce3 * ae3), hn3 = c9(ue3 * ae3), ln3 = c9(mt3 * ce3);
        return new d6(Dn2, dn3, ln3, hn3);
      }
      const V5 = c9(B4 * _4), Y3 = c9(C6 * T4), Z3 = c9(U3 * E6 * R4), X2 = c9(A4 * $4), et2 = c9((B4 + C6) * (_4 + T4) - V5 - Y3), pt3 = X2 - Z3, ee3 = X2 + Z3, ne3 = c9(Y3 - b6 * V5), un3 = c9(et2 * pt3), cn3 = c9(ee3 * ne3), an3 = c9(et2 * ne3), fn3 = c9(pt3 * ee3);
      return new d6(un3, cn3, fn3, an3);
    }
    subtract(f6) {
      return this.add(f6.negate());
    }
    wNAF(f6) {
      return q2.wNAFCached(this, f6, d6.normalizeZ);
    }
    multiply(f6) {
      const b6 = f6;
      ft("scalar", b6, j2, r6);
      const { p: E6, f: B4 } = this.wNAF(b6);
      return d6.normalizeZ([E6, B4])[0];
    }
    multiplyUnsafe(f6, b6 = d6.ZERO) {
      const E6 = f6;
      return ft("scalar", E6, G, r6), E6 === G ? F3 : this.is0() || E6 === j2 ? this : q2.wNAFCachedUnsafe(this, E6, d6.normalizeZ, b6);
    }
    isSmallOrder() {
      return this.multiplyUnsafe(i8).is0();
    }
    isTorsionFree() {
      return q2.unsafeLadder(this, r6).is0();
    }
    toAffine(f6) {
      return v7(this, f6);
    }
    clearCofactor() {
      const { h: f6 } = e10;
      return f6 === j2 ? this : this.multiplyUnsafe(f6);
    }
    static fromHex(f6, b6 = false) {
      const { d: E6, a: B4 } = e10, C6 = n11.BYTES;
      f6 = W("pointHex", f6, C6), Tt("zip215", b6);
      const A4 = f6.slice(), U3 = f6[C6 - 1];
      A4[C6 - 1] = U3 & -129;
      const _4 = Et(A4), T4 = b6 ? D3 : n11.ORDER;
      ft("pointHex.y", _4, G, T4);
      const $4 = c9(_4 * _4), R4 = c9($4 - j2), V5 = c9(E6 * $4 - B4);
      let { isValid: Y3, value: Z3 } = p5(R4, V5);
      if (!Y3) throw new Error("Point.fromHex: invalid y coordinate");
      const X2 = (Z3 & j2) === j2, et2 = (U3 & 128) !== 0;
      if (!b6 && Z3 === G && et2) throw new Error("Point.fromHex: x=0 and x_0=1");
      return et2 !== X2 && (Z3 = c9(-Z3)), d6.fromAffine({ x: Z3, y: _4 });
    }
    static fromPrivateKey(f6) {
      return O5(f6).point;
    }
    toRawBytes() {
      const { x: f6, y: b6 } = this.toAffine(), E6 = Nt(b6, n11.BYTES);
      return E6[E6.length - 1] |= f6 & j2 ? 128 : 0, E6;
    }
    toHex() {
      return Ft(this.toRawBytes());
    }
  }
  d6.BASE = new d6(e10.Gx, e10.Gy, j2, c9(e10.Gx * e10.Gy)), d6.ZERO = new d6(G, j2, j2, G);
  const { BASE: m4, ZERO: F3 } = d6, q2 = lr(d6, u4 * 8);
  function z5(y7) {
    return H(y7, r6);
  }
  function I4(y7) {
    return z5(Et(y7));
  }
  function O5(y7) {
    const f6 = n11.BYTES;
    y7 = W("private key", y7, f6);
    const b6 = W("hashed private key", s8(y7), 2 * f6), E6 = w5(b6.slice(0, f6)), B4 = b6.slice(f6, 2 * f6), C6 = I4(E6), A4 = m4.multiply(C6), U3 = A4.toRawBytes();
    return { head: E6, prefix: B4, scalar: C6, point: A4, pointBytes: U3 };
  }
  function ot2(y7) {
    return O5(y7).pointBytes;
  }
  function tt3(y7 = new Uint8Array(), ...f6) {
    const b6 = ye(...f6);
    return I4(s8(h8(b6, W("context", y7), !!o10)));
  }
  function st(y7, f6, b6 = {}) {
    y7 = W("message", y7), o10 && (y7 = o10(y7));
    const { prefix: E6, scalar: B4, pointBytes: C6 } = O5(f6), A4 = tt3(b6.context, E6, y7), U3 = m4.multiply(A4).toRawBytes(), _4 = tt3(b6.context, U3, C6, y7), T4 = z5(A4 + _4 * B4);
    ft("signature.s", T4, G, r6);
    const $4 = ye(U3, Nt(T4, n11.BYTES));
    return W("result", $4, n11.BYTES * 2);
  }
  const at2 = Er;
  function Ct3(y7, f6, b6, E6 = at2) {
    const { context: B4, zip215: C6 } = E6, A4 = n11.BYTES;
    y7 = W("signature", y7, 2 * A4), f6 = W("message", f6), b6 = W("publicKey", b6, A4), C6 !== void 0 && Tt("zip215", C6), o10 && (f6 = o10(f6));
    const U3 = Et(y7.slice(A4, 2 * A4));
    let _4, T4, $4;
    try {
      _4 = d6.fromHex(b6, C6), T4 = d6.fromHex(y7.slice(0, A4), C6), $4 = m4.multiplyUnsafe(U3);
    } catch {
      return false;
    }
    if (!C6 && _4.isSmallOrder()) return false;
    const R4 = tt3(B4, T4.toRawBytes(), _4.toRawBytes(), f6);
    return T4.add(_4.multiplyUnsafe(R4)).subtract($4).clearCofactor().equals(d6.ZERO);
  }
  return m4._setWindowSize(8), { CURVE: e10, getPublicKey: ot2, sign: st, verify: Ct3, ExtendedPoint: d6, utils: { getExtendedPublicKey: O5, randomPrivateKey: () => a5(n11.BYTES), precompute(y7 = 8, f6 = d6.BASE) {
    return f6._setWindowSize(y7), f6.multiply(BigInt(3)), f6;
  } } };
}
BigInt(0), BigInt(1);
var kt = BigInt("57896044618658097711785492504343953926634992332820282019728792003956564819949");
var Ue = BigInt("19681161376707505956807079304988542015446066515923890162744021073123829784752");
BigInt(0);
var xr = BigInt(1);
var Te = BigInt(2);
BigInt(3);
var Br = BigInt(5);
var Cr = BigInt(8);
function Ar(t6) {
  const e10 = BigInt(10), n11 = BigInt(20), r6 = BigInt(40), o10 = BigInt(80), s8 = kt, u4 = t6 * t6 % s8 * t6 % s8, i8 = J2(u4, Te, s8) * u4 % s8, D3 = J2(i8, xr, s8) * t6 % s8, c9 = J2(D3, Br, s8) * D3 % s8, l12 = J2(c9, e10, s8) * c9 % s8, p5 = J2(l12, n11, s8) * l12 % s8, w5 = J2(p5, r6, s8) * p5 % s8, h8 = J2(w5, o10, s8) * w5 % s8, g4 = J2(h8, o10, s8) * w5 % s8, S6 = J2(g4, e10, s8) * c9 % s8;
  return { pow_p_5_8: J2(S6, Te, s8) * t6 % s8, b2: u4 };
}
function mr(t6) {
  return t6[0] &= 248, t6[31] &= 127, t6[31] |= 64, t6;
}
function _r(t6, e10) {
  const n11 = kt, r6 = H(e10 * e10 * e10, n11), o10 = H(r6 * r6 * e10, n11), s8 = Ar(t6 * o10).pow_p_5_8;
  let a5 = H(t6 * r6 * s8, n11);
  const u4 = H(e10 * a5 * a5, n11), i8 = a5, D3 = H(a5 * Ue, n11), c9 = u4 === t6, l12 = u4 === H(-t6, n11), p5 = u4 === H(-t6 * Ue, n11);
  return c9 && (a5 = i8), (l12 || p5) && (a5 = D3), ur(a5, n11) && (a5 = H(-a5, n11)), { isValid: c9 || l12, value: a5 };
}
var Sr = (() => _e(kt, void 0, true))();
var vr = (() => ({ a: BigInt(-1), d: BigInt("37095705934669439343138083508754565189542113879843219016388785533085940283555"), Fp: Sr, n: BigInt("7237005577332262213973186563042994240857116359379907606001950938285454250989"), h: Cr, Gx: BigInt("15112221349535400772501151409588531511454012693041857206046113283949847762202"), Gy: BigInt("46316835694926478169428394003475163141307993866256225615783033603165251855960"), hash: Kn, randomBytes: he, adjustScalarBytes: mr, uvRatio: _r }))();
var Rt = (() => yr(vr))();
var jt = "EdDSA";
var Zt = "JWT";
var ut = ".";
var Dt = "base64url";
var Gt = "utf8";
var xt = "utf8";
var Vt = ":";
var Yt = "did";
var Jt = "key";
var dt = "base58btc";
var Kt = "z";
var Wt = "K36";
var Ne = 32;
function Xt(t6) {
  return globalThis.Buffer != null ? new Uint8Array(t6.buffer, t6.byteOffset, t6.byteLength) : t6;
}
function Le(t6 = 0) {
  return globalThis.Buffer != null && globalThis.Buffer.allocUnsafe != null ? Xt(globalThis.Buffer.allocUnsafe(t6)) : new Uint8Array(t6);
}
function Oe(t6, e10) {
  e10 || (e10 = t6.reduce((o10, s8) => o10 + s8.length, 0));
  const n11 = Le(e10);
  let r6 = 0;
  for (const o10 of t6) n11.set(o10, r6), r6 += o10.length;
  return Xt(n11);
}
function Ir(t6, e10) {
  if (t6.length >= 255) throw new TypeError("Alphabet too long");
  for (var n11 = new Uint8Array(256), r6 = 0; r6 < n11.length; r6++) n11[r6] = 255;
  for (var o10 = 0; o10 < t6.length; o10++) {
    var s8 = t6.charAt(o10), a5 = s8.charCodeAt(0);
    if (n11[a5] !== 255) throw new TypeError(s8 + " is ambiguous");
    n11[a5] = o10;
  }
  var u4 = t6.length, i8 = t6.charAt(0), D3 = Math.log(u4) / Math.log(256), c9 = Math.log(256) / Math.log(u4);
  function l12(h8) {
    if (h8 instanceof Uint8Array || (ArrayBuffer.isView(h8) ? h8 = new Uint8Array(h8.buffer, h8.byteOffset, h8.byteLength) : Array.isArray(h8) && (h8 = Uint8Array.from(h8))), !(h8 instanceof Uint8Array)) throw new TypeError("Expected Uint8Array");
    if (h8.length === 0) return "";
    for (var g4 = 0, S6 = 0, v7 = 0, L4 = h8.length; v7 !== L4 && h8[v7] === 0; ) v7++, g4++;
    for (var d6 = (L4 - v7) * c9 + 1 >>> 0, m4 = new Uint8Array(d6); v7 !== L4; ) {
      for (var F3 = h8[v7], q2 = 0, z5 = d6 - 1; (F3 !== 0 || q2 < S6) && z5 !== -1; z5--, q2++) F3 += 256 * m4[z5] >>> 0, m4[z5] = F3 % u4 >>> 0, F3 = F3 / u4 >>> 0;
      if (F3 !== 0) throw new Error("Non-zero carry");
      S6 = q2, v7++;
    }
    for (var I4 = d6 - S6; I4 !== d6 && m4[I4] === 0; ) I4++;
    for (var O5 = i8.repeat(g4); I4 < d6; ++I4) O5 += t6.charAt(m4[I4]);
    return O5;
  }
  function p5(h8) {
    if (typeof h8 != "string") throw new TypeError("Expected String");
    if (h8.length === 0) return new Uint8Array();
    var g4 = 0;
    if (h8[g4] !== " ") {
      for (var S6 = 0, v7 = 0; h8[g4] === i8; ) S6++, g4++;
      for (var L4 = (h8.length - g4) * D3 + 1 >>> 0, d6 = new Uint8Array(L4); h8[g4]; ) {
        var m4 = n11[h8.charCodeAt(g4)];
        if (m4 === 255) return;
        for (var F3 = 0, q2 = L4 - 1; (m4 !== 0 || F3 < v7) && q2 !== -1; q2--, F3++) m4 += u4 * d6[q2] >>> 0, d6[q2] = m4 % 256 >>> 0, m4 = m4 / 256 >>> 0;
        if (m4 !== 0) throw new Error("Non-zero carry");
        v7 = F3, g4++;
      }
      if (h8[g4] !== " ") {
        for (var z5 = L4 - v7; z5 !== L4 && d6[z5] === 0; ) z5++;
        for (var I4 = new Uint8Array(S6 + (L4 - z5)), O5 = S6; z5 !== L4; ) I4[O5++] = d6[z5++];
        return I4;
      }
    }
  }
  function w5(h8) {
    var g4 = p5(h8);
    if (g4) return g4;
    throw new Error(`Non-${e10} character`);
  }
  return { encode: l12, decodeUnsafe: p5, decode: w5 };
}
var Ur = Ir;
var Tr = Ur;
var He = (t6) => {
  if (t6 instanceof Uint8Array && t6.constructor.name === "Uint8Array") return t6;
  if (t6 instanceof ArrayBuffer) return new Uint8Array(t6);
  if (ArrayBuffer.isView(t6)) return new Uint8Array(t6.buffer, t6.byteOffset, t6.byteLength);
  throw new Error("Unknown type, must be binary type");
};
var Fr = (t6) => new TextEncoder().encode(t6);
var Nr = (t6) => new TextDecoder().decode(t6);
var Lr = class {
  constructor(e10, n11, r6) {
    this.name = e10, this.prefix = n11, this.baseEncode = r6;
  }
  encode(e10) {
    if (e10 instanceof Uint8Array) return `${this.prefix}${this.baseEncode(e10)}`;
    throw Error("Unknown type, must be binary type");
  }
};
var Or = class {
  constructor(e10, n11, r6) {
    if (this.name = e10, this.prefix = n11, n11.codePointAt(0) === void 0) throw new Error("Invalid prefix character");
    this.prefixCodePoint = n11.codePointAt(0), this.baseDecode = r6;
  }
  decode(e10) {
    if (typeof e10 == "string") {
      if (e10.codePointAt(0) !== this.prefixCodePoint) throw Error(`Unable to decode multibase string ${JSON.stringify(e10)}, ${this.name} decoder only supports inputs prefixed with ${this.prefix}`);
      return this.baseDecode(e10.slice(this.prefix.length));
    } else throw Error("Can only multibase decode strings");
  }
  or(e10) {
    return ze(this, e10);
  }
};
var Hr = class {
  constructor(e10) {
    this.decoders = e10;
  }
  or(e10) {
    return ze(this, e10);
  }
  decode(e10) {
    const n11 = e10[0], r6 = this.decoders[n11];
    if (r6) return r6.decode(e10);
    throw RangeError(`Unable to decode multibase string ${JSON.stringify(e10)}, only inputs prefixed with ${Object.keys(this.decoders)} are supported`);
  }
};
var ze = (t6, e10) => new Hr({ ...t6.decoders || { [t6.prefix]: t6 }, ...e10.decoders || { [e10.prefix]: e10 } });
var zr = class {
  constructor(e10, n11, r6, o10) {
    this.name = e10, this.prefix = n11, this.baseEncode = r6, this.baseDecode = o10, this.encoder = new Lr(e10, n11, r6), this.decoder = new Or(e10, n11, o10);
  }
  encode(e10) {
    return this.encoder.encode(e10);
  }
  decode(e10) {
    return this.decoder.decode(e10);
  }
};
var Bt = ({ name: t6, prefix: e10, encode: n11, decode: r6 }) => new zr(t6, e10, n11, r6);
var ht = ({ prefix: t6, name: e10, alphabet: n11 }) => {
  const { encode: r6, decode: o10 } = Tr(n11, e10);
  return Bt({ prefix: t6, name: e10, encode: r6, decode: (s8) => He(o10(s8)) });
};
var Mr = (t6, e10, n11, r6) => {
  const o10 = {};
  for (let c9 = 0; c9 < e10.length; ++c9) o10[e10[c9]] = c9;
  let s8 = t6.length;
  for (; t6[s8 - 1] === "="; ) --s8;
  const a5 = new Uint8Array(s8 * n11 / 8 | 0);
  let u4 = 0, i8 = 0, D3 = 0;
  for (let c9 = 0; c9 < s8; ++c9) {
    const l12 = o10[t6[c9]];
    if (l12 === void 0) throw new SyntaxError(`Non-${r6} character`);
    i8 = i8 << n11 | l12, u4 += n11, u4 >= 8 && (u4 -= 8, a5[D3++] = 255 & i8 >> u4);
  }
  if (u4 >= n11 || 255 & i8 << 8 - u4) throw new SyntaxError("Unexpected end of data");
  return a5;
};
var qr = (t6, e10, n11) => {
  const r6 = e10[e10.length - 1] === "=", o10 = (1 << n11) - 1;
  let s8 = "", a5 = 0, u4 = 0;
  for (let i8 = 0; i8 < t6.length; ++i8) for (u4 = u4 << 8 | t6[i8], a5 += 8; a5 > n11; ) a5 -= n11, s8 += e10[o10 & u4 >> a5];
  if (a5 && (s8 += e10[o10 & u4 << n11 - a5]), r6) for (; s8.length * n11 & 7; ) s8 += "=";
  return s8;
};
var k4 = ({ name: t6, prefix: e10, bitsPerChar: n11, alphabet: r6 }) => Bt({ prefix: e10, name: t6, encode(o10) {
  return qr(o10, r6, n11);
}, decode(o10) {
  return Mr(o10, r6, n11, t6);
} });
var $r = Bt({ prefix: "\0", name: "identity", encode: (t6) => Nr(t6), decode: (t6) => Fr(t6) });
var kr = Object.freeze({ __proto__: null, identity: $r });
var Rr = k4({ prefix: "0", name: "base2", alphabet: "01", bitsPerChar: 1 });
var jr = Object.freeze({ __proto__: null, base2: Rr });
var Zr = k4({ prefix: "7", name: "base8", alphabet: "01234567", bitsPerChar: 3 });
var Gr = Object.freeze({ __proto__: null, base8: Zr });
var Vr = ht({ prefix: "9", name: "base10", alphabet: "0123456789" });
var Yr = Object.freeze({ __proto__: null, base10: Vr });
var Jr = k4({ prefix: "f", name: "base16", alphabet: "0123456789abcdef", bitsPerChar: 4 });
var Kr = k4({ prefix: "F", name: "base16upper", alphabet: "0123456789ABCDEF", bitsPerChar: 4 });
var Wr = Object.freeze({ __proto__: null, base16: Jr, base16upper: Kr });
var Xr = k4({ prefix: "b", name: "base32", alphabet: "abcdefghijklmnopqrstuvwxyz234567", bitsPerChar: 5 });
var Pr = k4({ prefix: "B", name: "base32upper", alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567", bitsPerChar: 5 });
var Qr = k4({ prefix: "c", name: "base32pad", alphabet: "abcdefghijklmnopqrstuvwxyz234567=", bitsPerChar: 5 });
var to = k4({ prefix: "C", name: "base32padupper", alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567=", bitsPerChar: 5 });
var eo = k4({ prefix: "v", name: "base32hex", alphabet: "0123456789abcdefghijklmnopqrstuv", bitsPerChar: 5 });
var no = k4({ prefix: "V", name: "base32hexupper", alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV", bitsPerChar: 5 });
var ro = k4({ prefix: "t", name: "base32hexpad", alphabet: "0123456789abcdefghijklmnopqrstuv=", bitsPerChar: 5 });
var oo = k4({ prefix: "T", name: "base32hexpadupper", alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV=", bitsPerChar: 5 });
var so = k4({ prefix: "h", name: "base32z", alphabet: "ybndrfg8ejkmcpqxot1uwisza345h769", bitsPerChar: 5 });
var io = Object.freeze({ __proto__: null, base32: Xr, base32upper: Pr, base32pad: Qr, base32padupper: to, base32hex: eo, base32hexupper: no, base32hexpad: ro, base32hexpadupper: oo, base32z: so });
var uo = ht({ prefix: "k", name: "base36", alphabet: "0123456789abcdefghijklmnopqrstuvwxyz" });
var co = ht({ prefix: "K", name: "base36upper", alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ" });
var ao = Object.freeze({ __proto__: null, base36: uo, base36upper: co });
var fo = ht({ name: "base58btc", prefix: "z", alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz" });
var Do = ht({ name: "base58flickr", prefix: "Z", alphabet: "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ" });
var ho = Object.freeze({ __proto__: null, base58btc: fo, base58flickr: Do });
var lo = k4({ prefix: "m", name: "base64", alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", bitsPerChar: 6 });
var bo = k4({ prefix: "M", name: "base64pad", alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", bitsPerChar: 6 });
var po = k4({ prefix: "u", name: "base64url", alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", bitsPerChar: 6 });
var wo = k4({ prefix: "U", name: "base64urlpad", alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_=", bitsPerChar: 6 });
var Eo = Object.freeze({ __proto__: null, base64: lo, base64pad: bo, base64url: po, base64urlpad: wo });
var Me = Array.from("\u{1F680}\u{1FA90}\u2604\u{1F6F0}\u{1F30C}\u{1F311}\u{1F312}\u{1F313}\u{1F314}\u{1F315}\u{1F316}\u{1F317}\u{1F318}\u{1F30D}\u{1F30F}\u{1F30E}\u{1F409}\u2600\u{1F4BB}\u{1F5A5}\u{1F4BE}\u{1F4BF}\u{1F602}\u2764\u{1F60D}\u{1F923}\u{1F60A}\u{1F64F}\u{1F495}\u{1F62D}\u{1F618}\u{1F44D}\u{1F605}\u{1F44F}\u{1F601}\u{1F525}\u{1F970}\u{1F494}\u{1F496}\u{1F499}\u{1F622}\u{1F914}\u{1F606}\u{1F644}\u{1F4AA}\u{1F609}\u263A\u{1F44C}\u{1F917}\u{1F49C}\u{1F614}\u{1F60E}\u{1F607}\u{1F339}\u{1F926}\u{1F389}\u{1F49E}\u270C\u2728\u{1F937}\u{1F631}\u{1F60C}\u{1F338}\u{1F64C}\u{1F60B}\u{1F497}\u{1F49A}\u{1F60F}\u{1F49B}\u{1F642}\u{1F493}\u{1F929}\u{1F604}\u{1F600}\u{1F5A4}\u{1F603}\u{1F4AF}\u{1F648}\u{1F447}\u{1F3B6}\u{1F612}\u{1F92D}\u2763\u{1F61C}\u{1F48B}\u{1F440}\u{1F62A}\u{1F611}\u{1F4A5}\u{1F64B}\u{1F61E}\u{1F629}\u{1F621}\u{1F92A}\u{1F44A}\u{1F973}\u{1F625}\u{1F924}\u{1F449}\u{1F483}\u{1F633}\u270B\u{1F61A}\u{1F61D}\u{1F634}\u{1F31F}\u{1F62C}\u{1F643}\u{1F340}\u{1F337}\u{1F63B}\u{1F613}\u2B50\u2705\u{1F97A}\u{1F308}\u{1F608}\u{1F918}\u{1F4A6}\u2714\u{1F623}\u{1F3C3}\u{1F490}\u2639\u{1F38A}\u{1F498}\u{1F620}\u261D\u{1F615}\u{1F33A}\u{1F382}\u{1F33B}\u{1F610}\u{1F595}\u{1F49D}\u{1F64A}\u{1F639}\u{1F5E3}\u{1F4AB}\u{1F480}\u{1F451}\u{1F3B5}\u{1F91E}\u{1F61B}\u{1F534}\u{1F624}\u{1F33C}\u{1F62B}\u26BD\u{1F919}\u2615\u{1F3C6}\u{1F92B}\u{1F448}\u{1F62E}\u{1F646}\u{1F37B}\u{1F343}\u{1F436}\u{1F481}\u{1F632}\u{1F33F}\u{1F9E1}\u{1F381}\u26A1\u{1F31E}\u{1F388}\u274C\u270A\u{1F44B}\u{1F630}\u{1F928}\u{1F636}\u{1F91D}\u{1F6B6}\u{1F4B0}\u{1F353}\u{1F4A2}\u{1F91F}\u{1F641}\u{1F6A8}\u{1F4A8}\u{1F92C}\u2708\u{1F380}\u{1F37A}\u{1F913}\u{1F619}\u{1F49F}\u{1F331}\u{1F616}\u{1F476}\u{1F974}\u25B6\u27A1\u2753\u{1F48E}\u{1F4B8}\u2B07\u{1F628}\u{1F31A}\u{1F98B}\u{1F637}\u{1F57A}\u26A0\u{1F645}\u{1F61F}\u{1F635}\u{1F44E}\u{1F932}\u{1F920}\u{1F927}\u{1F4CC}\u{1F535}\u{1F485}\u{1F9D0}\u{1F43E}\u{1F352}\u{1F617}\u{1F911}\u{1F30A}\u{1F92F}\u{1F437}\u260E\u{1F4A7}\u{1F62F}\u{1F486}\u{1F446}\u{1F3A4}\u{1F647}\u{1F351}\u2744\u{1F334}\u{1F4A3}\u{1F438}\u{1F48C}\u{1F4CD}\u{1F940}\u{1F922}\u{1F445}\u{1F4A1}\u{1F4A9}\u{1F450}\u{1F4F8}\u{1F47B}\u{1F910}\u{1F92E}\u{1F3BC}\u{1F975}\u{1F6A9}\u{1F34E}\u{1F34A}\u{1F47C}\u{1F48D}\u{1F4E3}\u{1F942}");
var go = Me.reduce((t6, e10, n11) => (t6[n11] = e10, t6), []);
var yo = Me.reduce((t6, e10, n11) => (t6[e10.codePointAt(0)] = n11, t6), []);
function xo(t6) {
  return t6.reduce((e10, n11) => (e10 += go[n11], e10), "");
}
function Bo(t6) {
  const e10 = [];
  for (const n11 of t6) {
    const r6 = yo[n11.codePointAt(0)];
    if (r6 === void 0) throw new Error(`Non-base256emoji character: ${n11}`);
    e10.push(r6);
  }
  return new Uint8Array(e10);
}
var Co = Bt({ prefix: "\u{1F680}", name: "base256emoji", encode: xo, decode: Bo });
var Ao = Object.freeze({ __proto__: null, base256emoji: Co });
var mo = $e;
var qe = 128;
var _o = 127;
var So = ~_o;
var vo = Math.pow(2, 31);
function $e(t6, e10, n11) {
  e10 = e10 || [], n11 = n11 || 0;
  for (var r6 = n11; t6 >= vo; ) e10[n11++] = t6 & 255 | qe, t6 /= 128;
  for (; t6 & So; ) e10[n11++] = t6 & 255 | qe, t6 >>>= 7;
  return e10[n11] = t6 | 0, $e.bytes = n11 - r6 + 1, e10;
}
var Io = Pt;
var Uo = 128;
var ke = 127;
function Pt(t6, r6) {
  var n11 = 0, r6 = r6 || 0, o10 = 0, s8 = r6, a5, u4 = t6.length;
  do {
    if (s8 >= u4) throw Pt.bytes = 0, new RangeError("Could not decode varint");
    a5 = t6[s8++], n11 += o10 < 28 ? (a5 & ke) << o10 : (a5 & ke) * Math.pow(2, o10), o10 += 7;
  } while (a5 >= Uo);
  return Pt.bytes = s8 - r6, n11;
}
var To = Math.pow(2, 7);
var Fo = Math.pow(2, 14);
var No = Math.pow(2, 21);
var Lo = Math.pow(2, 28);
var Oo = Math.pow(2, 35);
var Ho = Math.pow(2, 42);
var zo = Math.pow(2, 49);
var Mo = Math.pow(2, 56);
var qo = Math.pow(2, 63);
var $o = function(t6) {
  return t6 < To ? 1 : t6 < Fo ? 2 : t6 < No ? 3 : t6 < Lo ? 4 : t6 < Oo ? 5 : t6 < Ho ? 6 : t6 < zo ? 7 : t6 < Mo ? 8 : t6 < qo ? 9 : 10;
};
var ko = { encode: mo, decode: Io, encodingLength: $o };
var Re = ko;
var je = (t6, e10, n11 = 0) => (Re.encode(t6, e10, n11), e10);
var Ze = (t6) => Re.encodingLength(t6);
var Qt = (t6, e10) => {
  const n11 = e10.byteLength, r6 = Ze(t6), o10 = r6 + Ze(n11), s8 = new Uint8Array(o10 + n11);
  return je(t6, s8, 0), je(n11, s8, r6), s8.set(e10, o10), new Ro(t6, n11, e10, s8);
};
var Ro = class {
  constructor(e10, n11, r6, o10) {
    this.code = e10, this.size = n11, this.digest = r6, this.bytes = o10;
  }
};
var Ge = ({ name: t6, code: e10, encode: n11 }) => new jo(t6, e10, n11);
var jo = class {
  constructor(e10, n11, r6) {
    this.name = e10, this.code = n11, this.encode = r6;
  }
  digest(e10) {
    if (e10 instanceof Uint8Array) {
      const n11 = this.encode(e10);
      return n11 instanceof Uint8Array ? Qt(this.code, n11) : n11.then((r6) => Qt(this.code, r6));
    } else throw Error("Unknown type, must be binary type");
  }
};
var Ve = (t6) => async (e10) => new Uint8Array(await crypto.subtle.digest(t6, e10));
var Zo = Ge({ name: "sha2-256", code: 18, encode: Ve("SHA-256") });
var Go = Ge({ name: "sha2-512", code: 19, encode: Ve("SHA-512") });
var Vo = Object.freeze({ __proto__: null, sha256: Zo, sha512: Go });
var Ye = 0;
var Yo = "identity";
var Je = He;
var Jo = (t6) => Qt(Ye, Je(t6));
var Ko = { code: Ye, name: Yo, encode: Je, digest: Jo };
var Wo = Object.freeze({ __proto__: null, identity: Ko });
new TextEncoder(), new TextDecoder();
var Ke = { ...kr, ...jr, ...Gr, ...Yr, ...Wr, ...io, ...ao, ...ho, ...Eo, ...Ao };
({ ...Vo, ...Wo });
function We(t6, e10, n11, r6) {
  return { name: t6, prefix: e10, encoder: { name: t6, prefix: e10, encode: n11 }, decoder: { decode: r6 } };
}
var Xe = We("utf8", "u", (t6) => "u" + new TextDecoder("utf8").decode(t6), (t6) => new TextEncoder().encode(t6.substring(1)));
var te = We("ascii", "a", (t6) => {
  let e10 = "a";
  for (let n11 = 0; n11 < t6.length; n11++) e10 += String.fromCharCode(t6[n11]);
  return e10;
}, (t6) => {
  t6 = t6.substring(1);
  const e10 = Le(t6.length);
  for (let n11 = 0; n11 < t6.length; n11++) e10[n11] = t6.charCodeAt(n11);
  return e10;
});
var Pe = { utf8: Xe, "utf-8": Xe, hex: Ke.base16, latin1: te, ascii: te, binary: te, ...Ke };
function ct(t6, e10 = "utf8") {
  const n11 = Pe[e10];
  if (!n11) throw new Error(`Unsupported encoding "${e10}"`);
  return (e10 === "utf8" || e10 === "utf-8") && globalThis.Buffer != null && globalThis.Buffer.from != null ? globalThis.Buffer.from(t6.buffer, t6.byteOffset, t6.byteLength).toString("utf8") : n11.encoder.encode(t6).substring(1);
}
function rt(t6, e10 = "utf8") {
  const n11 = Pe[e10];
  if (!n11) throw new Error(`Unsupported encoding "${e10}"`);
  return (e10 === "utf8" || e10 === "utf-8") && globalThis.Buffer != null && globalThis.Buffer.from != null ? Xt(globalThis.Buffer.from(t6, "utf-8")) : n11.decoder.decode(`${n11.prefix}${t6}`);
}
function lt(t6) {
  return safeJsonParse(ct(rt(t6, Dt), Gt));
}
function bt(t6) {
  return ct(rt(safeJsonStringify(t6), Gt), Dt);
}
function Qe(t6) {
  const e10 = rt(Wt, dt), n11 = Kt + ct(Oe([e10, t6]), dt);
  return [Yt, Jt, n11].join(Vt);
}
function en(t6) {
  return ct(t6, Dt);
}
function nn(t6) {
  return rt(t6, Dt);
}
function rn(t6) {
  return rt([bt(t6.header), bt(t6.payload)].join(ut), xt);
}
function on(t6) {
  return [bt(t6.header), bt(t6.payload), en(t6.signature)].join(ut);
}
function sn(t6) {
  const e10 = t6.split(ut), n11 = lt(e10[0]), r6 = lt(e10[1]), o10 = nn(e10[2]), s8 = rt(e10.slice(0, 2).join(ut), xt);
  return { header: n11, payload: r6, signature: o10, data: s8 };
}
function Po(t6 = he(Ne)) {
  const e10 = Rt.getPublicKey(t6);
  return { secretKey: Oe([t6, e10]), publicKey: e10 };
}
async function Qo(t6, e10, n11, r6, o10 = (0, import_time2.fromMiliseconds)(Date.now())) {
  const s8 = { alg: jt, typ: Zt }, a5 = Qe(r6.publicKey), u4 = o10 + n11, i8 = { iss: a5, sub: t6, aud: e10, iat: o10, exp: u4 }, D3 = rn({ header: s8, payload: i8 }), c9 = Rt.sign(D3, r6.secretKey.slice(0, 32));
  return on({ header: s8, payload: i8, signature: c9 });
}

// node_modules/detect-browser/es/index.js
var __spreadArray = function(to4, from3, pack) {
  if (pack || arguments.length === 2) for (var i8 = 0, l12 = from3.length, ar4; i8 < l12; i8++) {
    if (ar4 || !(i8 in from3)) {
      if (!ar4) ar4 = Array.prototype.slice.call(from3, 0, i8);
      ar4[i8] = from3[i8];
    }
  }
  return to4.concat(ar4 || Array.prototype.slice.call(from3));
};
var BrowserInfo = (
  /** @class */
  /* @__PURE__ */ function() {
    function BrowserInfo2(name2, version3, os2) {
      this.name = name2;
      this.version = version3;
      this.os = os2;
      this.type = "browser";
    }
    return BrowserInfo2;
  }()
);
var NodeInfo = (
  /** @class */
  /* @__PURE__ */ function() {
    function NodeInfo2(version3) {
      this.version = version3;
      this.type = "node";
      this.name = "node";
      this.os = process.platform;
    }
    return NodeInfo2;
  }()
);
var SearchBotDeviceInfo = (
  /** @class */
  /* @__PURE__ */ function() {
    function SearchBotDeviceInfo2(name2, version3, os2, bot) {
      this.name = name2;
      this.version = version3;
      this.os = os2;
      this.bot = bot;
      this.type = "bot-device";
    }
    return SearchBotDeviceInfo2;
  }()
);
var BotInfo = (
  /** @class */
  /* @__PURE__ */ function() {
    function BotInfo2() {
      this.type = "bot";
      this.bot = true;
      this.name = "bot";
      this.version = null;
      this.os = null;
    }
    return BotInfo2;
  }()
);
var ReactNativeInfo = (
  /** @class */
  /* @__PURE__ */ function() {
    function ReactNativeInfo2() {
      this.type = "react-native";
      this.name = "react-native";
      this.version = null;
      this.os = null;
    }
    return ReactNativeInfo2;
  }()
);
var SEARCHBOX_UA_REGEX = /alexa|bot|crawl(er|ing)|facebookexternalhit|feedburner|google web preview|nagios|postrank|pingdom|slurp|spider|yahoo!|yandex/;
var SEARCHBOT_OS_REGEX = /(nuhk|curl|Googlebot|Yammybot|Openbot|Slurp|MSNBot|Ask\ Jeeves\/Teoma|ia_archiver)/;
var REQUIRED_VERSION_PARTS = 3;
var userAgentRules = [
  ["aol", /AOLShield\/([0-9\._]+)/],
  ["edge", /Edge\/([0-9\._]+)/],
  ["edge-ios", /EdgiOS\/([0-9\._]+)/],
  ["yandexbrowser", /YaBrowser\/([0-9\._]+)/],
  ["kakaotalk", /KAKAOTALK\s([0-9\.]+)/],
  ["samsung", /SamsungBrowser\/([0-9\.]+)/],
  ["silk", /\bSilk\/([0-9._-]+)\b/],
  ["miui", /MiuiBrowser\/([0-9\.]+)$/],
  ["beaker", /BeakerBrowser\/([0-9\.]+)/],
  ["edge-chromium", /EdgA?\/([0-9\.]+)/],
  [
    "chromium-webview",
    /(?!Chrom.*OPR)wv\).*Chrom(?:e|ium)\/([0-9\.]+)(:?\s|$)/
  ],
  ["chrome", /(?!Chrom.*OPR)Chrom(?:e|ium)\/([0-9\.]+)(:?\s|$)/],
  ["phantomjs", /PhantomJS\/([0-9\.]+)(:?\s|$)/],
  ["crios", /CriOS\/([0-9\.]+)(:?\s|$)/],
  ["firefox", /Firefox\/([0-9\.]+)(?:\s|$)/],
  ["fxios", /FxiOS\/([0-9\.]+)/],
  ["opera-mini", /Opera Mini.*Version\/([0-9\.]+)/],
  ["opera", /Opera\/([0-9\.]+)(?:\s|$)/],
  ["opera", /OPR\/([0-9\.]+)(:?\s|$)/],
  ["pie", /^Microsoft Pocket Internet Explorer\/(\d+\.\d+)$/],
  ["pie", /^Mozilla\/\d\.\d+\s\(compatible;\s(?:MSP?IE|MSInternet Explorer) (\d+\.\d+);.*Windows CE.*\)$/],
  ["netfront", /^Mozilla\/\d\.\d+.*NetFront\/(\d.\d)/],
  ["ie", /Trident\/7\.0.*rv\:([0-9\.]+).*\).*Gecko$/],
  ["ie", /MSIE\s([0-9\.]+);.*Trident\/[4-7].0/],
  ["ie", /MSIE\s(7\.0)/],
  ["bb10", /BB10;\sTouch.*Version\/([0-9\.]+)/],
  ["android", /Android\s([0-9\.]+)/],
  ["ios", /Version\/([0-9\._]+).*Mobile.*Safari.*/],
  ["safari", /Version\/([0-9\._]+).*Safari/],
  ["facebook", /FB[AS]V\/([0-9\.]+)/],
  ["instagram", /Instagram\s([0-9\.]+)/],
  ["ios-webview", /AppleWebKit\/([0-9\.]+).*Mobile/],
  ["ios-webview", /AppleWebKit\/([0-9\.]+).*Gecko\)$/],
  ["curl", /^curl\/([0-9\.]+)$/],
  ["searchbot", SEARCHBOX_UA_REGEX]
];
var operatingSystemRules = [
  ["iOS", /iP(hone|od|ad)/],
  ["Android OS", /Android/],
  ["BlackBerry OS", /BlackBerry|BB10/],
  ["Windows Mobile", /IEMobile/],
  ["Amazon OS", /Kindle/],
  ["Windows 3.11", /Win16/],
  ["Windows 95", /(Windows 95)|(Win95)|(Windows_95)/],
  ["Windows 98", /(Windows 98)|(Win98)/],
  ["Windows 2000", /(Windows NT 5.0)|(Windows 2000)/],
  ["Windows XP", /(Windows NT 5.1)|(Windows XP)/],
  ["Windows Server 2003", /(Windows NT 5.2)/],
  ["Windows Vista", /(Windows NT 6.0)/],
  ["Windows 7", /(Windows NT 6.1)/],
  ["Windows 8", /(Windows NT 6.2)/],
  ["Windows 8.1", /(Windows NT 6.3)/],
  ["Windows 10", /(Windows NT 10.0)/],
  ["Windows ME", /Windows ME/],
  ["Windows CE", /Windows CE|WinCE|Microsoft Pocket Internet Explorer/],
  ["Open BSD", /OpenBSD/],
  ["Sun OS", /SunOS/],
  ["Chrome OS", /CrOS/],
  ["Linux", /(Linux)|(X11)/],
  ["Mac OS", /(Mac_PowerPC)|(Macintosh)/],
  ["QNX", /QNX/],
  ["BeOS", /BeOS/],
  ["OS/2", /OS\/2/]
];
function detect(userAgent) {
  if (!!userAgent) {
    return parseUserAgent(userAgent);
  }
  if (typeof document === "undefined" && typeof navigator !== "undefined" && navigator.product === "ReactNative") {
    return new ReactNativeInfo();
  }
  if (typeof navigator !== "undefined") {
    return parseUserAgent(navigator.userAgent);
  }
  return getNodeVersion();
}
function matchUserAgent(ua2) {
  return ua2 !== "" && userAgentRules.reduce(function(matched, _a) {
    var browser = _a[0], regex = _a[1];
    if (matched) {
      return matched;
    }
    var uaMatch = regex.exec(ua2);
    return !!uaMatch && [browser, uaMatch];
  }, false);
}
function parseUserAgent(ua2) {
  var matchedRule = matchUserAgent(ua2);
  if (!matchedRule) {
    return null;
  }
  var name2 = matchedRule[0], match = matchedRule[1];
  if (name2 === "searchbot") {
    return new BotInfo();
  }
  var versionParts = match[1] && match[1].split(".").join("_").split("_").slice(0, 3);
  if (versionParts) {
    if (versionParts.length < REQUIRED_VERSION_PARTS) {
      versionParts = __spreadArray(__spreadArray([], versionParts, true), createVersionParts(REQUIRED_VERSION_PARTS - versionParts.length), true);
    }
  } else {
    versionParts = [];
  }
  var version3 = versionParts.join(".");
  var os2 = detectOS(ua2);
  var searchBotMatch = SEARCHBOT_OS_REGEX.exec(ua2);
  if (searchBotMatch && searchBotMatch[1]) {
    return new SearchBotDeviceInfo(name2, version3, os2, searchBotMatch[1]);
  }
  return new BrowserInfo(name2, version3, os2);
}
function detectOS(ua2) {
  for (var ii2 = 0, count = operatingSystemRules.length; ii2 < count; ii2++) {
    var _a = operatingSystemRules[ii2], os2 = _a[0], regex = _a[1];
    var match = regex.exec(ua2);
    if (match) {
      return os2;
    }
  }
  return null;
}
function getNodeVersion() {
  var isNode2 = typeof process !== "undefined" && process.version;
  return isNode2 ? new NodeInfo(process.version.slice(1)) : null;
}
function createVersionParts(count) {
  var output = [];
  for (var ii2 = 0; ii2 < count; ii2++) {
    output.push("0");
  }
  return output;
}

// node_modules/@walletconnect/utils/dist/index.es.js
var import_time3 = __toESM(require_cjs());
var import_window_getters = __toESM(require_cjs2());
var import_window_metadata = __toESM(require_cjs3());

// node_modules/viem/_esm/accounts/utils/publicKeyToAddress.js
init_getAddress();
init_keccak256();
function publicKeyToAddress(publicKey) {
  const address = keccak256(`0x${publicKey.substring(4)}`).substring(26);
  return checksumAddress(`0x${address}`);
}

// node_modules/viem/_esm/utils/signature/recoverPublicKey.js
init_isHex();
init_fromHex();
init_toHex();
async function recoverPublicKey({ hash, signature }) {
  const hashHex = isHex(hash) ? hash : toHex(hash);
  const { secp256k1: secp256k12 } = await Promise.resolve().then(() => (init_secp256k1(), secp256k1_exports));
  const signature_ = (() => {
    if (typeof signature === "object" && "r" in signature && "s" in signature) {
      const { r: r6, s: s8, v: v7, yParity } = signature;
      const yParityOrV2 = Number(yParity ?? v7);
      const recoveryBit2 = toRecoveryBit(yParityOrV2);
      return new secp256k12.Signature(hexToBigInt(r6), hexToBigInt(s8)).addRecoveryBit(recoveryBit2);
    }
    const signatureHex = isHex(signature) ? signature : toHex(signature);
    const yParityOrV = hexToNumber(`0x${signatureHex.slice(130)}`);
    const recoveryBit = toRecoveryBit(yParityOrV);
    return secp256k12.Signature.fromCompact(signatureHex.substring(2, 130)).addRecoveryBit(recoveryBit);
  })();
  const publicKey = signature_.recoverPublicKey(hashHex.substring(2)).toHex(false);
  return `0x${publicKey}`;
}
function toRecoveryBit(yParityOrV) {
  if (yParityOrV === 0 || yParityOrV === 1)
    return yParityOrV;
  if (yParityOrV === 27)
    return 0;
  if (yParityOrV === 28)
    return 1;
  throw new Error("Invalid yParityOrV value");
}

// node_modules/viem/_esm/utils/signature/recoverAddress.js
async function recoverAddress({ hash, signature }) {
  return publicKeyToAddress(await recoverPublicKey({ hash, signature }));
}

// node_modules/base-x/src/esm/index.js
function base(ALPHABET2) {
  if (ALPHABET2.length >= 255) {
    throw new TypeError("Alphabet too long");
  }
  const BASE_MAP = new Uint8Array(256);
  for (let j3 = 0; j3 < BASE_MAP.length; j3++) {
    BASE_MAP[j3] = 255;
  }
  for (let i8 = 0; i8 < ALPHABET2.length; i8++) {
    const x5 = ALPHABET2.charAt(i8);
    const xc2 = x5.charCodeAt(0);
    if (BASE_MAP[xc2] !== 255) {
      throw new TypeError(x5 + " is ambiguous");
    }
    BASE_MAP[xc2] = i8;
  }
  const BASE = ALPHABET2.length;
  const LEADER = ALPHABET2.charAt(0);
  const FACTOR = Math.log(BASE) / Math.log(256);
  const iFACTOR = Math.log(256) / Math.log(BASE);
  function encode5(source) {
    if (source instanceof Uint8Array) {
    } else if (ArrayBuffer.isView(source)) {
      source = new Uint8Array(source.buffer, source.byteOffset, source.byteLength);
    } else if (Array.isArray(source)) {
      source = Uint8Array.from(source);
    }
    if (!(source instanceof Uint8Array)) {
      throw new TypeError("Expected Uint8Array");
    }
    if (source.length === 0) {
      return "";
    }
    let zeroes = 0;
    let length2 = 0;
    let pbegin = 0;
    const pend = source.length;
    while (pbegin !== pend && source[pbegin] === 0) {
      pbegin++;
      zeroes++;
    }
    const size2 = (pend - pbegin) * iFACTOR + 1 >>> 0;
    const b58 = new Uint8Array(size2);
    while (pbegin !== pend) {
      let carry = source[pbegin];
      let i8 = 0;
      for (let it1 = size2 - 1; (carry !== 0 || i8 < length2) && it1 !== -1; it1--, i8++) {
        carry += 256 * b58[it1] >>> 0;
        b58[it1] = carry % BASE >>> 0;
        carry = carry / BASE >>> 0;
      }
      if (carry !== 0) {
        throw new Error("Non-zero carry");
      }
      length2 = i8;
      pbegin++;
    }
    let it22 = size2 - length2;
    while (it22 !== size2 && b58[it22] === 0) {
      it22++;
    }
    let str = LEADER.repeat(zeroes);
    for (; it22 < size2; ++it22) {
      str += ALPHABET2.charAt(b58[it22]);
    }
    return str;
  }
  function decodeUnsafe(source) {
    if (typeof source !== "string") {
      throw new TypeError("Expected String");
    }
    if (source.length === 0) {
      return new Uint8Array();
    }
    let psz = 0;
    let zeroes = 0;
    let length2 = 0;
    while (source[psz] === LEADER) {
      zeroes++;
      psz++;
    }
    const size2 = (source.length - psz) * FACTOR + 1 >>> 0;
    const b256 = new Uint8Array(size2);
    while (psz < source.length) {
      const charCode = source.charCodeAt(psz);
      if (charCode > 255) {
        return;
      }
      let carry = BASE_MAP[charCode];
      if (carry === 255) {
        return;
      }
      let i8 = 0;
      for (let it32 = size2 - 1; (carry !== 0 || i8 < length2) && it32 !== -1; it32--, i8++) {
        carry += BASE * b256[it32] >>> 0;
        b256[it32] = carry % 256 >>> 0;
        carry = carry / 256 >>> 0;
      }
      if (carry !== 0) {
        throw new Error("Non-zero carry");
      }
      length2 = i8;
      psz++;
    }
    let it4 = size2 - length2;
    while (it4 !== size2 && b256[it4] === 0) {
      it4++;
    }
    const vch = new Uint8Array(zeroes + (size2 - it4));
    let j3 = zeroes;
    while (it4 !== size2) {
      vch[j3++] = b256[it4++];
    }
    return vch;
  }
  function decode6(string2) {
    const buffer = decodeUnsafe(string2);
    if (buffer) {
      return buffer;
    }
    throw new Error("Non-base" + BASE + " character");
  }
  return {
    encode: encode5,
    decodeUnsafe,
    decode: decode6
  };
}
var esm_default = base;

// node_modules/bs58/src/esm/index.js
var ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var esm_default2 = esm_default(ALPHABET);

// node_modules/uint8arrays/esm/src/alloc.js
function allocUnsafe(size2 = 0) {
  if (globalThis.Buffer != null && globalThis.Buffer.allocUnsafe != null) {
    return globalThis.Buffer.allocUnsafe(size2);
  }
  return new Uint8Array(size2);
}

// node_modules/uint8arrays/esm/src/concat.js
function concat(arrays, length2) {
  if (!length2) {
    length2 = arrays.reduce((acc, curr) => acc + curr.length, 0);
  }
  const output = allocUnsafe(length2);
  let offset = 0;
  for (const arr of arrays) {
    output.set(arr, offset);
    offset += arr.length;
  }
  return output;
}

// node_modules/multiformats/esm/src/bases/identity.js
var identity_exports = {};
__export(identity_exports, {
  identity: () => identity
});

// node_modules/multiformats/esm/vendor/base-x.js
function base2(ALPHABET2, name2) {
  if (ALPHABET2.length >= 255) {
    throw new TypeError("Alphabet too long");
  }
  var BASE_MAP = new Uint8Array(256);
  for (var j3 = 0; j3 < BASE_MAP.length; j3++) {
    BASE_MAP[j3] = 255;
  }
  for (var i8 = 0; i8 < ALPHABET2.length; i8++) {
    var x5 = ALPHABET2.charAt(i8);
    var xc2 = x5.charCodeAt(0);
    if (BASE_MAP[xc2] !== 255) {
      throw new TypeError(x5 + " is ambiguous");
    }
    BASE_MAP[xc2] = i8;
  }
  var BASE = ALPHABET2.length;
  var LEADER = ALPHABET2.charAt(0);
  var FACTOR = Math.log(BASE) / Math.log(256);
  var iFACTOR = Math.log(256) / Math.log(BASE);
  function encode5(source) {
    if (source instanceof Uint8Array) ;
    else if (ArrayBuffer.isView(source)) {
      source = new Uint8Array(source.buffer, source.byteOffset, source.byteLength);
    } else if (Array.isArray(source)) {
      source = Uint8Array.from(source);
    }
    if (!(source instanceof Uint8Array)) {
      throw new TypeError("Expected Uint8Array");
    }
    if (source.length === 0) {
      return "";
    }
    var zeroes = 0;
    var length2 = 0;
    var pbegin = 0;
    var pend = source.length;
    while (pbegin !== pend && source[pbegin] === 0) {
      pbegin++;
      zeroes++;
    }
    var size2 = (pend - pbegin) * iFACTOR + 1 >>> 0;
    var b58 = new Uint8Array(size2);
    while (pbegin !== pend) {
      var carry = source[pbegin];
      var i9 = 0;
      for (var it1 = size2 - 1; (carry !== 0 || i9 < length2) && it1 !== -1; it1--, i9++) {
        carry += 256 * b58[it1] >>> 0;
        b58[it1] = carry % BASE >>> 0;
        carry = carry / BASE >>> 0;
      }
      if (carry !== 0) {
        throw new Error("Non-zero carry");
      }
      length2 = i9;
      pbegin++;
    }
    var it22 = size2 - length2;
    while (it22 !== size2 && b58[it22] === 0) {
      it22++;
    }
    var str = LEADER.repeat(zeroes);
    for (; it22 < size2; ++it22) {
      str += ALPHABET2.charAt(b58[it22]);
    }
    return str;
  }
  function decodeUnsafe(source) {
    if (typeof source !== "string") {
      throw new TypeError("Expected String");
    }
    if (source.length === 0) {
      return new Uint8Array();
    }
    var psz = 0;
    if (source[psz] === " ") {
      return;
    }
    var zeroes = 0;
    var length2 = 0;
    while (source[psz] === LEADER) {
      zeroes++;
      psz++;
    }
    var size2 = (source.length - psz) * FACTOR + 1 >>> 0;
    var b256 = new Uint8Array(size2);
    while (source[psz]) {
      var carry = BASE_MAP[source.charCodeAt(psz)];
      if (carry === 255) {
        return;
      }
      var i9 = 0;
      for (var it32 = size2 - 1; (carry !== 0 || i9 < length2) && it32 !== -1; it32--, i9++) {
        carry += BASE * b256[it32] >>> 0;
        b256[it32] = carry % 256 >>> 0;
        carry = carry / 256 >>> 0;
      }
      if (carry !== 0) {
        throw new Error("Non-zero carry");
      }
      length2 = i9;
      psz++;
    }
    if (source[psz] === " ") {
      return;
    }
    var it4 = size2 - length2;
    while (it4 !== size2 && b256[it4] === 0) {
      it4++;
    }
    var vch = new Uint8Array(zeroes + (size2 - it4));
    var j4 = zeroes;
    while (it4 !== size2) {
      vch[j4++] = b256[it4++];
    }
    return vch;
  }
  function decode6(string2) {
    var buffer = decodeUnsafe(string2);
    if (buffer) {
      return buffer;
    }
    throw new Error(`Non-${name2} character`);
  }
  return {
    encode: encode5,
    decodeUnsafe,
    decode: decode6
  };
}
var src = base2;
var _brrp__multiformats_scope_baseX = src;
var base_x_default = _brrp__multiformats_scope_baseX;

// node_modules/multiformats/esm/src/bytes.js
var empty = new Uint8Array(0);
var equals = (aa2, bb) => {
  if (aa2 === bb)
    return true;
  if (aa2.byteLength !== bb.byteLength) {
    return false;
  }
  for (let ii2 = 0; ii2 < aa2.byteLength; ii2++) {
    if (aa2[ii2] !== bb[ii2]) {
      return false;
    }
  }
  return true;
};
var coerce = (o10) => {
  if (o10 instanceof Uint8Array && o10.constructor.name === "Uint8Array")
    return o10;
  if (o10 instanceof ArrayBuffer)
    return new Uint8Array(o10);
  if (ArrayBuffer.isView(o10)) {
    return new Uint8Array(o10.buffer, o10.byteOffset, o10.byteLength);
  }
  throw new Error("Unknown type, must be binary type");
};
var fromString = (str) => new TextEncoder().encode(str);
var toString = (b6) => new TextDecoder().decode(b6);

// node_modules/multiformats/esm/src/bases/base.js
var Encoder = class {
  constructor(name2, prefix, baseEncode) {
    this.name = name2;
    this.prefix = prefix;
    this.baseEncode = baseEncode;
  }
  encode(bytes) {
    if (bytes instanceof Uint8Array) {
      return `${this.prefix}${this.baseEncode(bytes)}`;
    } else {
      throw Error("Unknown type, must be binary type");
    }
  }
};
var Decoder = class {
  constructor(name2, prefix, baseDecode) {
    this.name = name2;
    this.prefix = prefix;
    if (prefix.codePointAt(0) === void 0) {
      throw new Error("Invalid prefix character");
    }
    this.prefixCodePoint = prefix.codePointAt(0);
    this.baseDecode = baseDecode;
  }
  decode(text) {
    if (typeof text === "string") {
      if (text.codePointAt(0) !== this.prefixCodePoint) {
        throw Error(`Unable to decode multibase string ${JSON.stringify(text)}, ${this.name} decoder only supports inputs prefixed with ${this.prefix}`);
      }
      return this.baseDecode(text.slice(this.prefix.length));
    } else {
      throw Error("Can only multibase decode strings");
    }
  }
  or(decoder) {
    return or2(this, decoder);
  }
};
var ComposedDecoder = class {
  constructor(decoders) {
    this.decoders = decoders;
  }
  or(decoder) {
    return or2(this, decoder);
  }
  decode(input) {
    const prefix = input[0];
    const decoder = this.decoders[prefix];
    if (decoder) {
      return decoder.decode(input);
    } else {
      throw RangeError(`Unable to decode multibase string ${JSON.stringify(input)}, only inputs prefixed with ${Object.keys(this.decoders)} are supported`);
    }
  }
};
var or2 = (left, right) => new ComposedDecoder({
  ...left.decoders || { [left.prefix]: left },
  ...right.decoders || { [right.prefix]: right }
});
var Codec = class {
  constructor(name2, prefix, baseEncode, baseDecode) {
    this.name = name2;
    this.prefix = prefix;
    this.baseEncode = baseEncode;
    this.baseDecode = baseDecode;
    this.encoder = new Encoder(name2, prefix, baseEncode);
    this.decoder = new Decoder(name2, prefix, baseDecode);
  }
  encode(input) {
    return this.encoder.encode(input);
  }
  decode(input) {
    return this.decoder.decode(input);
  }
};
var from = ({ name: name2, prefix, encode: encode5, decode: decode6 }) => new Codec(name2, prefix, encode5, decode6);
var baseX = ({ prefix, name: name2, alphabet: alphabet2 }) => {
  const { encode: encode5, decode: decode6 } = base_x_default(alphabet2, name2);
  return from({
    prefix,
    name: name2,
    encode: encode5,
    decode: (text) => coerce(decode6(text))
  });
};
var decode = (string2, alphabet2, bitsPerChar, name2) => {
  const codes = {};
  for (let i8 = 0; i8 < alphabet2.length; ++i8) {
    codes[alphabet2[i8]] = i8;
  }
  let end = string2.length;
  while (string2[end - 1] === "=") {
    --end;
  }
  const out = new Uint8Array(end * bitsPerChar / 8 | 0);
  let bits = 0;
  let buffer = 0;
  let written = 0;
  for (let i8 = 0; i8 < end; ++i8) {
    const value = codes[string2[i8]];
    if (value === void 0) {
      throw new SyntaxError(`Non-${name2} character`);
    }
    buffer = buffer << bitsPerChar | value;
    bits += bitsPerChar;
    if (bits >= 8) {
      bits -= 8;
      out[written++] = 255 & buffer >> bits;
    }
  }
  if (bits >= bitsPerChar || 255 & buffer << 8 - bits) {
    throw new SyntaxError("Unexpected end of data");
  }
  return out;
};
var encode = (data2, alphabet2, bitsPerChar) => {
  const pad2 = alphabet2[alphabet2.length - 1] === "=";
  const mask = (1 << bitsPerChar) - 1;
  let out = "";
  let bits = 0;
  let buffer = 0;
  for (let i8 = 0; i8 < data2.length; ++i8) {
    buffer = buffer << 8 | data2[i8];
    bits += 8;
    while (bits > bitsPerChar) {
      bits -= bitsPerChar;
      out += alphabet2[mask & buffer >> bits];
    }
  }
  if (bits) {
    out += alphabet2[mask & buffer << bitsPerChar - bits];
  }
  if (pad2) {
    while (out.length * bitsPerChar & 7) {
      out += "=";
    }
  }
  return out;
};
var rfc4648 = ({ name: name2, prefix, bitsPerChar, alphabet: alphabet2 }) => {
  return from({
    prefix,
    name: name2,
    encode(input) {
      return encode(input, alphabet2, bitsPerChar);
    },
    decode(input) {
      return decode(input, alphabet2, bitsPerChar, name2);
    }
  });
};

// node_modules/multiformats/esm/src/bases/identity.js
var identity = from({
  prefix: "\0",
  name: "identity",
  encode: (buf) => toString(buf),
  decode: (str) => fromString(str)
});

// node_modules/multiformats/esm/src/bases/base2.js
var base2_exports = {};
__export(base2_exports, {
  base2: () => base22
});
var base22 = rfc4648({
  prefix: "0",
  name: "base2",
  alphabet: "01",
  bitsPerChar: 1
});

// node_modules/multiformats/esm/src/bases/base8.js
var base8_exports = {};
__export(base8_exports, {
  base8: () => base8
});
var base8 = rfc4648({
  prefix: "7",
  name: "base8",
  alphabet: "01234567",
  bitsPerChar: 3
});

// node_modules/multiformats/esm/src/bases/base10.js
var base10_exports = {};
__export(base10_exports, {
  base10: () => base10
});
var base10 = baseX({
  prefix: "9",
  name: "base10",
  alphabet: "0123456789"
});

// node_modules/multiformats/esm/src/bases/base16.js
var base16_exports = {};
__export(base16_exports, {
  base16: () => base16,
  base16upper: () => base16upper
});
var base16 = rfc4648({
  prefix: "f",
  name: "base16",
  alphabet: "0123456789abcdef",
  bitsPerChar: 4
});
var base16upper = rfc4648({
  prefix: "F",
  name: "base16upper",
  alphabet: "0123456789ABCDEF",
  bitsPerChar: 4
});

// node_modules/multiformats/esm/src/bases/base32.js
var base32_exports = {};
__export(base32_exports, {
  base32: () => base32,
  base32hex: () => base32hex,
  base32hexpad: () => base32hexpad,
  base32hexpadupper: () => base32hexpadupper,
  base32hexupper: () => base32hexupper,
  base32pad: () => base32pad,
  base32padupper: () => base32padupper,
  base32upper: () => base32upper,
  base32z: () => base32z
});
var base32 = rfc4648({
  prefix: "b",
  name: "base32",
  alphabet: "abcdefghijklmnopqrstuvwxyz234567",
  bitsPerChar: 5
});
var base32upper = rfc4648({
  prefix: "B",
  name: "base32upper",
  alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",
  bitsPerChar: 5
});
var base32pad = rfc4648({
  prefix: "c",
  name: "base32pad",
  alphabet: "abcdefghijklmnopqrstuvwxyz234567=",
  bitsPerChar: 5
});
var base32padupper = rfc4648({
  prefix: "C",
  name: "base32padupper",
  alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567=",
  bitsPerChar: 5
});
var base32hex = rfc4648({
  prefix: "v",
  name: "base32hex",
  alphabet: "0123456789abcdefghijklmnopqrstuv",
  bitsPerChar: 5
});
var base32hexupper = rfc4648({
  prefix: "V",
  name: "base32hexupper",
  alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV",
  bitsPerChar: 5
});
var base32hexpad = rfc4648({
  prefix: "t",
  name: "base32hexpad",
  alphabet: "0123456789abcdefghijklmnopqrstuv=",
  bitsPerChar: 5
});
var base32hexpadupper = rfc4648({
  prefix: "T",
  name: "base32hexpadupper",
  alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV=",
  bitsPerChar: 5
});
var base32z = rfc4648({
  prefix: "h",
  name: "base32z",
  alphabet: "ybndrfg8ejkmcpqxot1uwisza345h769",
  bitsPerChar: 5
});

// node_modules/multiformats/esm/src/bases/base36.js
var base36_exports = {};
__export(base36_exports, {
  base36: () => base36,
  base36upper: () => base36upper
});
var base36 = baseX({
  prefix: "k",
  name: "base36",
  alphabet: "0123456789abcdefghijklmnopqrstuvwxyz"
});
var base36upper = baseX({
  prefix: "K",
  name: "base36upper",
  alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
});

// node_modules/multiformats/esm/src/bases/base58.js
var base58_exports = {};
__export(base58_exports, {
  base58btc: () => base58btc,
  base58flickr: () => base58flickr
});
var base58btc = baseX({
  name: "base58btc",
  prefix: "z",
  alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
});
var base58flickr = baseX({
  name: "base58flickr",
  prefix: "Z",
  alphabet: "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ"
});

// node_modules/multiformats/esm/src/bases/base64.js
var base64_exports = {};
__export(base64_exports, {
  base64: () => base64,
  base64pad: () => base64pad,
  base64url: () => base64url,
  base64urlpad: () => base64urlpad
});
var base64 = rfc4648({
  prefix: "m",
  name: "base64",
  alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
  bitsPerChar: 6
});
var base64pad = rfc4648({
  prefix: "M",
  name: "base64pad",
  alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
  bitsPerChar: 6
});
var base64url = rfc4648({
  prefix: "u",
  name: "base64url",
  alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
  bitsPerChar: 6
});
var base64urlpad = rfc4648({
  prefix: "U",
  name: "base64urlpad",
  alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_=",
  bitsPerChar: 6
});

// node_modules/multiformats/esm/src/bases/base256emoji.js
var base256emoji_exports = {};
__export(base256emoji_exports, {
  base256emoji: () => base256emoji
});
var alphabet = Array.from("\u{1F680}\u{1FA90}\u2604\u{1F6F0}\u{1F30C}\u{1F311}\u{1F312}\u{1F313}\u{1F314}\u{1F315}\u{1F316}\u{1F317}\u{1F318}\u{1F30D}\u{1F30F}\u{1F30E}\u{1F409}\u2600\u{1F4BB}\u{1F5A5}\u{1F4BE}\u{1F4BF}\u{1F602}\u2764\u{1F60D}\u{1F923}\u{1F60A}\u{1F64F}\u{1F495}\u{1F62D}\u{1F618}\u{1F44D}\u{1F605}\u{1F44F}\u{1F601}\u{1F525}\u{1F970}\u{1F494}\u{1F496}\u{1F499}\u{1F622}\u{1F914}\u{1F606}\u{1F644}\u{1F4AA}\u{1F609}\u263A\u{1F44C}\u{1F917}\u{1F49C}\u{1F614}\u{1F60E}\u{1F607}\u{1F339}\u{1F926}\u{1F389}\u{1F49E}\u270C\u2728\u{1F937}\u{1F631}\u{1F60C}\u{1F338}\u{1F64C}\u{1F60B}\u{1F497}\u{1F49A}\u{1F60F}\u{1F49B}\u{1F642}\u{1F493}\u{1F929}\u{1F604}\u{1F600}\u{1F5A4}\u{1F603}\u{1F4AF}\u{1F648}\u{1F447}\u{1F3B6}\u{1F612}\u{1F92D}\u2763\u{1F61C}\u{1F48B}\u{1F440}\u{1F62A}\u{1F611}\u{1F4A5}\u{1F64B}\u{1F61E}\u{1F629}\u{1F621}\u{1F92A}\u{1F44A}\u{1F973}\u{1F625}\u{1F924}\u{1F449}\u{1F483}\u{1F633}\u270B\u{1F61A}\u{1F61D}\u{1F634}\u{1F31F}\u{1F62C}\u{1F643}\u{1F340}\u{1F337}\u{1F63B}\u{1F613}\u2B50\u2705\u{1F97A}\u{1F308}\u{1F608}\u{1F918}\u{1F4A6}\u2714\u{1F623}\u{1F3C3}\u{1F490}\u2639\u{1F38A}\u{1F498}\u{1F620}\u261D\u{1F615}\u{1F33A}\u{1F382}\u{1F33B}\u{1F610}\u{1F595}\u{1F49D}\u{1F64A}\u{1F639}\u{1F5E3}\u{1F4AB}\u{1F480}\u{1F451}\u{1F3B5}\u{1F91E}\u{1F61B}\u{1F534}\u{1F624}\u{1F33C}\u{1F62B}\u26BD\u{1F919}\u2615\u{1F3C6}\u{1F92B}\u{1F448}\u{1F62E}\u{1F646}\u{1F37B}\u{1F343}\u{1F436}\u{1F481}\u{1F632}\u{1F33F}\u{1F9E1}\u{1F381}\u26A1\u{1F31E}\u{1F388}\u274C\u270A\u{1F44B}\u{1F630}\u{1F928}\u{1F636}\u{1F91D}\u{1F6B6}\u{1F4B0}\u{1F353}\u{1F4A2}\u{1F91F}\u{1F641}\u{1F6A8}\u{1F4A8}\u{1F92C}\u2708\u{1F380}\u{1F37A}\u{1F913}\u{1F619}\u{1F49F}\u{1F331}\u{1F616}\u{1F476}\u{1F974}\u25B6\u27A1\u2753\u{1F48E}\u{1F4B8}\u2B07\u{1F628}\u{1F31A}\u{1F98B}\u{1F637}\u{1F57A}\u26A0\u{1F645}\u{1F61F}\u{1F635}\u{1F44E}\u{1F932}\u{1F920}\u{1F927}\u{1F4CC}\u{1F535}\u{1F485}\u{1F9D0}\u{1F43E}\u{1F352}\u{1F617}\u{1F911}\u{1F30A}\u{1F92F}\u{1F437}\u260E\u{1F4A7}\u{1F62F}\u{1F486}\u{1F446}\u{1F3A4}\u{1F647}\u{1F351}\u2744\u{1F334}\u{1F4A3}\u{1F438}\u{1F48C}\u{1F4CD}\u{1F940}\u{1F922}\u{1F445}\u{1F4A1}\u{1F4A9}\u{1F450}\u{1F4F8}\u{1F47B}\u{1F910}\u{1F92E}\u{1F3BC}\u{1F975}\u{1F6A9}\u{1F34E}\u{1F34A}\u{1F47C}\u{1F48D}\u{1F4E3}\u{1F942}");
var alphabetBytesToChars = alphabet.reduce((p5, c9, i8) => {
  p5[i8] = c9;
  return p5;
}, []);
var alphabetCharsToBytes = alphabet.reduce((p5, c9, i8) => {
  p5[c9.codePointAt(0)] = i8;
  return p5;
}, []);
function encode2(data2) {
  return data2.reduce((p5, c9) => {
    p5 += alphabetBytesToChars[c9];
    return p5;
  }, "");
}
function decode2(str) {
  const byts = [];
  for (const char of str) {
    const byt = alphabetCharsToBytes[char.codePointAt(0)];
    if (byt === void 0) {
      throw new Error(`Non-base256emoji character: ${char}`);
    }
    byts.push(byt);
  }
  return new Uint8Array(byts);
}
var base256emoji = from({
  prefix: "\u{1F680}",
  name: "base256emoji",
  encode: encode2,
  decode: decode2
});

// node_modules/multiformats/esm/src/hashes/sha2-browser.js
var sha2_browser_exports = {};
__export(sha2_browser_exports, {
  sha256: () => sha2562,
  sha512: () => sha512
});

// node_modules/multiformats/esm/vendor/varint.js
var encode_1 = encode3;
var MSB = 128;
var REST = 127;
var MSBALL = ~REST;
var INT = Math.pow(2, 31);
function encode3(num2, out, offset) {
  out = out || [];
  offset = offset || 0;
  var oldOffset = offset;
  while (num2 >= INT) {
    out[offset++] = num2 & 255 | MSB;
    num2 /= 128;
  }
  while (num2 & MSBALL) {
    out[offset++] = num2 & 255 | MSB;
    num2 >>>= 7;
  }
  out[offset] = num2 | 0;
  encode3.bytes = offset - oldOffset + 1;
  return out;
}
var decode3 = read;
var MSB$1 = 128;
var REST$1 = 127;
function read(buf, offset) {
  var res = 0, offset = offset || 0, shift = 0, counter = offset, b6, l12 = buf.length;
  do {
    if (counter >= l12) {
      read.bytes = 0;
      throw new RangeError("Could not decode varint");
    }
    b6 = buf[counter++];
    res += shift < 28 ? (b6 & REST$1) << shift : (b6 & REST$1) * Math.pow(2, shift);
    shift += 7;
  } while (b6 >= MSB$1);
  read.bytes = counter - offset;
  return res;
}
var N1 = Math.pow(2, 7);
var N22 = Math.pow(2, 14);
var N3 = Math.pow(2, 21);
var N4 = Math.pow(2, 28);
var N5 = Math.pow(2, 35);
var N6 = Math.pow(2, 42);
var N7 = Math.pow(2, 49);
var N8 = Math.pow(2, 56);
var N9 = Math.pow(2, 63);
var length = function(value) {
  return value < N1 ? 1 : value < N22 ? 2 : value < N3 ? 3 : value < N4 ? 4 : value < N5 ? 5 : value < N6 ? 6 : value < N7 ? 7 : value < N8 ? 8 : value < N9 ? 9 : 10;
};
var varint = {
  encode: encode_1,
  decode: decode3,
  encodingLength: length
};
var _brrp_varint = varint;
var varint_default = _brrp_varint;

// node_modules/multiformats/esm/src/varint.js
var decode4 = (data2, offset = 0) => {
  const code2 = varint_default.decode(data2, offset);
  return [
    code2,
    varint_default.decode.bytes
  ];
};
var encodeTo = (int, target, offset = 0) => {
  varint_default.encode(int, target, offset);
  return target;
};
var encodingLength = (int) => {
  return varint_default.encodingLength(int);
};

// node_modules/multiformats/esm/src/hashes/digest.js
var create = (code2, digest2) => {
  const size2 = digest2.byteLength;
  const sizeOffset = encodingLength(code2);
  const digestOffset = sizeOffset + encodingLength(size2);
  const bytes = new Uint8Array(digestOffset + size2);
  encodeTo(code2, bytes, 0);
  encodeTo(size2, bytes, sizeOffset);
  bytes.set(digest2, digestOffset);
  return new Digest(code2, size2, digest2, bytes);
};
var decode5 = (multihash) => {
  const bytes = coerce(multihash);
  const [code2, sizeOffset] = decode4(bytes);
  const [size2, digestOffset] = decode4(bytes.subarray(sizeOffset));
  const digest2 = bytes.subarray(sizeOffset + digestOffset);
  if (digest2.byteLength !== size2) {
    throw new Error("Incorrect length");
  }
  return new Digest(code2, size2, digest2, bytes);
};
var equals2 = (a5, b6) => {
  if (a5 === b6) {
    return true;
  } else {
    return a5.code === b6.code && a5.size === b6.size && equals(a5.bytes, b6.bytes);
  }
};
var Digest = class {
  constructor(code2, size2, digest2, bytes) {
    this.code = code2;
    this.size = size2;
    this.digest = digest2;
    this.bytes = bytes;
  }
};

// node_modules/multiformats/esm/src/hashes/hasher.js
var from2 = ({ name: name2, code: code2, encode: encode5 }) => new Hasher(name2, code2, encode5);
var Hasher = class {
  constructor(name2, code2, encode5) {
    this.name = name2;
    this.code = code2;
    this.encode = encode5;
  }
  digest(input) {
    if (input instanceof Uint8Array) {
      const result = this.encode(input);
      return result instanceof Uint8Array ? create(this.code, result) : result.then((digest2) => create(this.code, digest2));
    } else {
      throw Error("Unknown type, must be binary type");
    }
  }
};

// node_modules/multiformats/esm/src/hashes/sha2-browser.js
var sha = (name2) => async (data2) => new Uint8Array(await crypto.subtle.digest(name2, data2));
var sha2562 = from2({
  name: "sha2-256",
  code: 18,
  encode: sha("SHA-256")
});
var sha512 = from2({
  name: "sha2-512",
  code: 19,
  encode: sha("SHA-512")
});

// node_modules/multiformats/esm/src/hashes/identity.js
var identity_exports2 = {};
__export(identity_exports2, {
  identity: () => identity2
});
var code = 0;
var name = "identity";
var encode4 = coerce;
var digest = (input) => create(code, encode4(input));
var identity2 = {
  code,
  name,
  encode: encode4,
  digest
};

// node_modules/multiformats/esm/src/codecs/json.js
var textEncoder = new TextEncoder();
var textDecoder = new TextDecoder();

// node_modules/multiformats/esm/src/cid.js
var CID = class _CID {
  constructor(version3, code2, multihash, bytes) {
    this.code = code2;
    this.version = version3;
    this.multihash = multihash;
    this.bytes = bytes;
    this.byteOffset = bytes.byteOffset;
    this.byteLength = bytes.byteLength;
    this.asCID = this;
    this._baseCache = /* @__PURE__ */ new Map();
    Object.defineProperties(this, {
      byteOffset: hidden,
      byteLength: hidden,
      code: readonly,
      version: readonly,
      multihash: readonly,
      bytes: readonly,
      _baseCache: hidden,
      asCID: hidden
    });
  }
  toV0() {
    switch (this.version) {
      case 0: {
        return this;
      }
      default: {
        const { code: code2, multihash } = this;
        if (code2 !== DAG_PB_CODE) {
          throw new Error("Cannot convert a non dag-pb CID to CIDv0");
        }
        if (multihash.code !== SHA_256_CODE) {
          throw new Error("Cannot convert non sha2-256 multihash CID to CIDv0");
        }
        return _CID.createV0(multihash);
      }
    }
  }
  toV1() {
    switch (this.version) {
      case 0: {
        const { code: code2, digest: digest2 } = this.multihash;
        const multihash = create(code2, digest2);
        return _CID.createV1(this.code, multihash);
      }
      case 1: {
        return this;
      }
      default: {
        throw Error(`Can not convert CID version ${this.version} to version 0. This is a bug please report`);
      }
    }
  }
  equals(other) {
    return other && this.code === other.code && this.version === other.version && equals2(this.multihash, other.multihash);
  }
  toString(base3) {
    const { bytes, version: version3, _baseCache } = this;
    switch (version3) {
      case 0:
        return toStringV0(bytes, _baseCache, base3 || base58btc.encoder);
      default:
        return toStringV1(bytes, _baseCache, base3 || base32.encoder);
    }
  }
  toJSON() {
    return {
      code: this.code,
      version: this.version,
      hash: this.multihash.bytes
    };
  }
  get [Symbol.toStringTag]() {
    return "CID";
  }
  [Symbol.for("nodejs.util.inspect.custom")]() {
    return "CID(" + this.toString() + ")";
  }
  static isCID(value) {
    deprecate(/^0\.0/, IS_CID_DEPRECATION);
    return !!(value && (value[cidSymbol] || value.asCID === value));
  }
  get toBaseEncodedString() {
    throw new Error("Deprecated, use .toString()");
  }
  get codec() {
    throw new Error('"codec" property is deprecated, use integer "code" property instead');
  }
  get buffer() {
    throw new Error("Deprecated .buffer property, use .bytes to get Uint8Array instead");
  }
  get multibaseName() {
    throw new Error('"multibaseName" property is deprecated');
  }
  get prefix() {
    throw new Error('"prefix" property is deprecated');
  }
  static asCID(value) {
    if (value instanceof _CID) {
      return value;
    } else if (value != null && value.asCID === value) {
      const { version: version3, code: code2, multihash, bytes } = value;
      return new _CID(version3, code2, multihash, bytes || encodeCID(version3, code2, multihash.bytes));
    } else if (value != null && value[cidSymbol] === true) {
      const { version: version3, multihash, code: code2 } = value;
      const digest2 = decode5(multihash);
      return _CID.create(version3, code2, digest2);
    } else {
      return null;
    }
  }
  static create(version3, code2, digest2) {
    if (typeof code2 !== "number") {
      throw new Error("String codecs are no longer supported");
    }
    switch (version3) {
      case 0: {
        if (code2 !== DAG_PB_CODE) {
          throw new Error(`Version 0 CID must use dag-pb (code: ${DAG_PB_CODE}) block encoding`);
        } else {
          return new _CID(version3, code2, digest2, digest2.bytes);
        }
      }
      case 1: {
        const bytes = encodeCID(version3, code2, digest2.bytes);
        return new _CID(version3, code2, digest2, bytes);
      }
      default: {
        throw new Error("Invalid version");
      }
    }
  }
  static createV0(digest2) {
    return _CID.create(0, DAG_PB_CODE, digest2);
  }
  static createV1(code2, digest2) {
    return _CID.create(1, code2, digest2);
  }
  static decode(bytes) {
    const [cid, remainder] = _CID.decodeFirst(bytes);
    if (remainder.length) {
      throw new Error("Incorrect length");
    }
    return cid;
  }
  static decodeFirst(bytes) {
    const specs = _CID.inspectBytes(bytes);
    const prefixSize = specs.size - specs.multihashSize;
    const multihashBytes = coerce(bytes.subarray(prefixSize, prefixSize + specs.multihashSize));
    if (multihashBytes.byteLength !== specs.multihashSize) {
      throw new Error("Incorrect length");
    }
    const digestBytes = multihashBytes.subarray(specs.multihashSize - specs.digestSize);
    const digest2 = new Digest(specs.multihashCode, specs.digestSize, digestBytes, multihashBytes);
    const cid = specs.version === 0 ? _CID.createV0(digest2) : _CID.createV1(specs.codec, digest2);
    return [
      cid,
      bytes.subarray(specs.size)
    ];
  }
  static inspectBytes(initialBytes) {
    let offset = 0;
    const next = () => {
      const [i8, length2] = decode4(initialBytes.subarray(offset));
      offset += length2;
      return i8;
    };
    let version3 = next();
    let codec = DAG_PB_CODE;
    if (version3 === 18) {
      version3 = 0;
      offset = 0;
    } else if (version3 === 1) {
      codec = next();
    }
    if (version3 !== 0 && version3 !== 1) {
      throw new RangeError(`Invalid CID version ${version3}`);
    }
    const prefixSize = offset;
    const multihashCode = next();
    const digestSize = next();
    const size2 = offset + digestSize;
    const multihashSize = size2 - prefixSize;
    return {
      version: version3,
      codec,
      multihashCode,
      digestSize,
      multihashSize,
      size: size2
    };
  }
  static parse(source, base3) {
    const [prefix, bytes] = parseCIDtoBytes(source, base3);
    const cid = _CID.decode(bytes);
    cid._baseCache.set(prefix, source);
    return cid;
  }
};
var parseCIDtoBytes = (source, base3) => {
  switch (source[0]) {
    case "Q": {
      const decoder = base3 || base58btc;
      return [
        base58btc.prefix,
        decoder.decode(`${base58btc.prefix}${source}`)
      ];
    }
    case base58btc.prefix: {
      const decoder = base3 || base58btc;
      return [
        base58btc.prefix,
        decoder.decode(source)
      ];
    }
    case base32.prefix: {
      const decoder = base3 || base32;
      return [
        base32.prefix,
        decoder.decode(source)
      ];
    }
    default: {
      if (base3 == null) {
        throw Error("To parse non base32 or base58btc encoded CID multibase decoder must be provided");
      }
      return [
        source[0],
        base3.decode(source)
      ];
    }
  }
};
var toStringV0 = (bytes, cache, base3) => {
  const { prefix } = base3;
  if (prefix !== base58btc.prefix) {
    throw Error(`Cannot string encode V0 in ${base3.name} encoding`);
  }
  const cid = cache.get(prefix);
  if (cid == null) {
    const cid2 = base3.encode(bytes).slice(1);
    cache.set(prefix, cid2);
    return cid2;
  } else {
    return cid;
  }
};
var toStringV1 = (bytes, cache, base3) => {
  const { prefix } = base3;
  const cid = cache.get(prefix);
  if (cid == null) {
    const cid2 = base3.encode(bytes);
    cache.set(prefix, cid2);
    return cid2;
  } else {
    return cid;
  }
};
var DAG_PB_CODE = 112;
var SHA_256_CODE = 18;
var encodeCID = (version3, code2, multihash) => {
  const codeOffset = encodingLength(version3);
  const hashOffset = codeOffset + encodingLength(code2);
  const bytes = new Uint8Array(hashOffset + multihash.byteLength);
  encodeTo(version3, bytes, 0);
  encodeTo(code2, bytes, codeOffset);
  bytes.set(multihash, hashOffset);
  return bytes;
};
var cidSymbol = Symbol.for("@ipld/js-cid/CID");
var readonly = {
  writable: false,
  configurable: false,
  enumerable: true
};
var hidden = {
  writable: false,
  enumerable: false,
  configurable: false
};
var version2 = "0.0.0-dev";
var deprecate = (range, message) => {
  if (range.test(version2)) {
    console.warn(message);
  } else {
    throw new Error(message);
  }
};
var IS_CID_DEPRECATION = `CID.isCID(v) is deprecated and will be removed in the next major release.
Following code pattern:

if (CID.isCID(value)) {
  doSomethingWithCID(value)
}

Is replaced with:

const cid = CID.asCID(value)
if (cid) {
  // Make sure to use cid instead of value
  doSomethingWithCID(cid)
}
`;

// node_modules/multiformats/esm/src/basics.js
var bases = {
  ...identity_exports,
  ...base2_exports,
  ...base8_exports,
  ...base10_exports,
  ...base16_exports,
  ...base32_exports,
  ...base36_exports,
  ...base58_exports,
  ...base64_exports,
  ...base256emoji_exports
};
var hashes = {
  ...sha2_browser_exports,
  ...identity_exports2
};

// node_modules/uint8arrays/esm/src/util/bases.js
function createCodec(name2, prefix, encode5, decode6) {
  return {
    name: name2,
    prefix,
    encoder: {
      name: name2,
      prefix,
      encode: encode5
    },
    decoder: { decode: decode6 }
  };
}
var string = createCodec("utf8", "u", (buf) => {
  const decoder = new TextDecoder("utf8");
  return "u" + decoder.decode(buf);
}, (str) => {
  const encoder3 = new TextEncoder();
  return encoder3.encode(str.substring(1));
});
var ascii = createCodec("ascii", "a", (buf) => {
  let string2 = "a";
  for (let i8 = 0; i8 < buf.length; i8++) {
    string2 += String.fromCharCode(buf[i8]);
  }
  return string2;
}, (str) => {
  str = str.substring(1);
  const buf = allocUnsafe(str.length);
  for (let i8 = 0; i8 < str.length; i8++) {
    buf[i8] = str.charCodeAt(i8);
  }
  return buf;
});
var BASES = {
  utf8: string,
  "utf-8": string,
  hex: bases.base16,
  latin1: ascii,
  ascii,
  binary: ascii,
  ...bases
};
var bases_default = BASES;

// node_modules/uint8arrays/esm/src/from-string.js
function fromString2(string2, encoding = "utf8") {
  const base3 = bases_default[encoding];
  if (!base3) {
    throw new Error(`Unsupported encoding "${encoding}"`);
  }
  if ((encoding === "utf8" || encoding === "utf-8") && globalThis.Buffer != null && globalThis.Buffer.from != null) {
    return globalThis.Buffer.from(string2, "utf8");
  }
  return base3.decoder.decode(`${base3.prefix}${string2}`);
}

// node_modules/uint8arrays/esm/src/to-string.js
function toString2(array, encoding = "utf8") {
  const base3 = bases_default[encoding];
  if (!base3) {
    throw new Error(`Unsupported encoding "${encoding}"`);
  }
  if ((encoding === "utf8" || encoding === "utf-8") && globalThis.Buffer != null && globalThis.Buffer.from != null) {
    return globalThis.Buffer.from(array.buffer, array.byteOffset, array.byteLength).toString("utf8");
  }
  return base3.encoder.encode(array).substring(1);
}

// node_modules/@walletconnect/relay-api/dist/index.es.js
var C2 = { waku: { publish: "waku_publish", batchPublish: "waku_batchPublish", subscribe: "waku_subscribe", batchSubscribe: "waku_batchSubscribe", subscription: "waku_subscription", unsubscribe: "waku_unsubscribe", batchUnsubscribe: "waku_batchUnsubscribe", batchFetchMessages: "waku_batchFetchMessages" }, irn: { publish: "irn_publish", batchPublish: "irn_batchPublish", subscribe: "irn_subscribe", batchSubscribe: "irn_batchSubscribe", subscription: "irn_subscription", unsubscribe: "irn_unsubscribe", batchUnsubscribe: "irn_batchUnsubscribe", batchFetchMessages: "irn_batchFetchMessages" }, iridium: { publish: "iridium_publish", batchPublish: "iridium_batchPublish", subscribe: "iridium_subscribe", batchSubscribe: "iridium_batchSubscribe", subscription: "iridium_subscription", unsubscribe: "iridium_unsubscribe", batchUnsubscribe: "iridium_batchUnsubscribe", batchFetchMessages: "iridium_batchFetchMessages" } };

// node_modules/@walletconnect/utils/dist/index.es.js
var ae = ":";
function Ne2(t6) {
  const [e10, n11] = t6.split(ae);
  return { namespace: e10, reference: n11 };
}
function ue(t6, e10) {
  return t6.includes(":") ? [t6] : e10.chains || [];
}
var Zo2 = Object.defineProperty;
var Yo2 = Object.defineProperties;
var Go2 = Object.getOwnPropertyDescriptors;
var Tn2 = Object.getOwnPropertySymbols;
var Wo2 = Object.prototype.hasOwnProperty;
var Xo = Object.prototype.propertyIsEnumerable;
var Rn2 = (t6, e10, n11) => e10 in t6 ? Zo2(t6, e10, { enumerable: true, configurable: true, writable: true, value: n11 }) : t6[e10] = n11;
var _n2 = (t6, e10) => {
  for (var n11 in e10 || (e10 = {})) Wo2.call(e10, n11) && Rn2(t6, n11, e10[n11]);
  if (Tn2) for (var n11 of Tn2(e10)) Xo.call(e10, n11) && Rn2(t6, n11, e10[n11]);
  return t6;
};
var Jo2 = (t6, e10) => Yo2(t6, Go2(e10));
var $n2 = "ReactNative";
var Y = { reactNative: "react-native", node: "node", browser: "browser", unknown: "unknown" };
var jn2 = "js";
function _e2() {
  return typeof process < "u" && typeof process.versions < "u" && typeof process.versions.node < "u";
}
function pt() {
  return !(0, import_window_getters.getDocument)() && !!(0, import_window_getters.getNavigator)() && navigator.product === $n2;
}
function ei() {
  return pt() && typeof global < "u" && typeof (global == null ? void 0 : global.Platform) < "u" && (global == null ? void 0 : global.Platform.OS) === "android";
}
function ni() {
  return pt() && typeof global < "u" && typeof (global == null ? void 0 : global.Platform) < "u" && (global == null ? void 0 : global.Platform.OS) === "ios";
}
function Tt2() {
  return !_e2() && !!(0, import_window_getters.getNavigator)() && !!(0, import_window_getters.getDocument)();
}
function xt2() {
  return pt() ? Y.reactNative : _e2() ? Y.node : Tt2() ? Y.browser : Y.unknown;
}
function ri() {
  var t6;
  try {
    return pt() && typeof global < "u" && typeof (global == null ? void 0 : global.Application) < "u" ? (t6 = global.Application) == null ? void 0 : t6.applicationId : void 0;
  } catch {
    return;
  }
}
function Cn2(t6, e10) {
  const n11 = new URLSearchParams(t6);
  for (const r6 of Object.keys(e10).sort()) if (e10.hasOwnProperty(r6)) {
    const o10 = e10[r6];
    o10 !== void 0 && n11.set(r6, o10);
  }
  return n11.toString();
}
function oi(t6) {
  var e10, n11;
  const r6 = Pn2();
  try {
    return t6 != null && t6.url && r6.url && new URL(t6.url).host !== new URL(r6.url).host && (console.warn(`The configured WalletConnect 'metadata.url':${t6.url} differs from the actual page url:${r6.url}. This is probably unintended and can lead to issues.`), t6.url = r6.url), (e10 = t6?.icons) != null && e10.length && t6.icons.length > 0 && (t6.icons = t6.icons.filter((o10) => o10 !== "")), Jo2(_n2(_n2({}, r6), t6), { url: t6?.url || r6.url, name: t6?.name || r6.name, description: t6?.description || r6.description, icons: (n11 = t6?.icons) != null && n11.length && t6.icons.length > 0 ? t6.icons : r6.icons });
  } catch (o10) {
    return console.warn("Error populating app metadata", o10), t6 || r6;
  }
}
function Pn2() {
  return (0, import_window_metadata.getWindowMetadata)() || { name: "", description: "", url: "", icons: [""] };
}
function kn2() {
  if (xt2() === Y.reactNative && typeof global < "u" && typeof (global == null ? void 0 : global.Platform) < "u") {
    const { OS: n11, Version: r6 } = global.Platform;
    return [n11, r6].join("-");
  }
  const t6 = detect();
  if (t6 === null) return "unknown";
  const e10 = t6.os ? t6.os.replace(" ", "").toLowerCase() : "unknown";
  return t6.type === "browser" ? [e10, t6.name, t6.version].join("-") : [e10, t6.version].join("-");
}
function Vn2() {
  var t6;
  const e10 = xt2();
  return e10 === Y.browser ? [e10, ((t6 = (0, import_window_getters.getLocation)()) == null ? void 0 : t6.host) || "unknown"].join(":") : e10;
}
function Mn2(t6, e10, n11) {
  const r6 = kn2(), o10 = Vn2();
  return [[t6, e10].join("-"), [jn2, n11].join("-"), r6, o10].join("/");
}
function si({ protocol: t6, version: e10, relayUrl: n11, sdkVersion: r6, auth: o10, projectId: i8, useOnCloseEvent: s8, bundleId: c9, packageName: a5 }) {
  const u4 = n11.split("?"), l12 = Mn2(t6, e10, r6), f6 = { auth: o10, ua: l12, projectId: i8, useOnCloseEvent: s8 || void 0, packageName: a5 || void 0, bundleId: c9 || void 0 }, h8 = Cn2(u4[1] || "", f6);
  return u4[0] + "?" + h8;
}
function gt2(t6, e10) {
  return t6.filter((n11) => e10.includes(n11)).length === t6.length;
}
function fi(t6) {
  return Object.fromEntries(t6.entries());
}
function li(t6) {
  return new Map(Object.entries(t6));
}
function gi(t6 = import_time3.FIVE_MINUTES, e10) {
  const n11 = (0, import_time3.toMiliseconds)(t6 || import_time3.FIVE_MINUTES);
  let r6, o10, i8, s8;
  return { resolve: (c9) => {
    i8 && r6 && (clearTimeout(i8), r6(c9), s8 = Promise.resolve(c9));
  }, reject: (c9) => {
    i8 && o10 && (clearTimeout(i8), o10(c9));
  }, done: () => new Promise((c9, a5) => {
    if (s8) return c9(s8);
    i8 = setTimeout(() => {
      const u4 = new Error(e10);
      s8 = Promise.reject(u4), a5(u4);
    }, n11), r6 = c9, o10 = a5;
  }) };
}
function yi(t6, e10, n11) {
  return new Promise(async (r6, o10) => {
    const i8 = setTimeout(() => o10(new Error(n11)), e10);
    try {
      const s8 = await t6;
      r6(s8);
    } catch (s8) {
      o10(s8);
    }
    clearTimeout(i8);
  });
}
function $e2(t6, e10) {
  if (typeof e10 == "string" && e10.startsWith(`${t6}:`)) return e10;
  if (t6.toLowerCase() === "topic") {
    if (typeof e10 != "string") throw new Error('Value must be "string" for expirer target type: topic');
    return `topic:${e10}`;
  } else if (t6.toLowerCase() === "id") {
    if (typeof e10 != "number") throw new Error('Value must be "number" for expirer target type: id');
    return `id:${e10}`;
  }
  throw new Error(`Unknown expirer target type: ${t6}`);
}
function mi(t6) {
  return $e2("topic", t6);
}
function wi(t6) {
  return $e2("id", t6);
}
function bi(t6) {
  const [e10, n11] = t6.split(":"), r6 = { id: void 0, topic: void 0 };
  if (e10 === "topic" && typeof n11 == "string") r6.topic = n11;
  else if (e10 === "id" && Number.isInteger(Number(n11))) r6.id = Number(n11);
  else throw new Error(`Invalid target, expected id:number or topic:string, got ${e10}:${n11}`);
  return r6;
}
function Ei(t6, e10) {
  return (0, import_time3.fromMiliseconds)((e10 || Date.now()) + (0, import_time3.toMiliseconds)(t6));
}
function vi(t6) {
  return Date.now() >= (0, import_time3.toMiliseconds)(t6);
}
function xi(t6, e10) {
  return `${t6}${e10 ? `:${e10}` : ""}`;
}
function ot(t6 = [], e10 = []) {
  return [.../* @__PURE__ */ new Set([...t6, ...e10])];
}
async function Si({ id: t6, topic: e10, wcDeepLink: n11 }) {
  var r6;
  try {
    if (!n11) return;
    const o10 = typeof n11 == "string" ? JSON.parse(n11) : n11, i8 = o10?.href;
    if (typeof i8 != "string") return;
    const s8 = Kn2(i8, t6, e10), c9 = xt2();
    if (c9 === Y.browser) {
      if (!((r6 = (0, import_window_getters.getDocument)()) != null && r6.hasFocus())) {
        console.warn("Document does not have focus, skipping deeplink.");
        return;
      }
      Fn2(s8);
    } else c9 === Y.reactNative && typeof (global == null ? void 0 : global.Linking) < "u" && await global.Linking.openURL(s8);
  } catch (o10) {
    console.error(o10);
  }
}
function Kn2(t6, e10, n11) {
  const r6 = `requestId=${e10}&sessionTopic=${n11}`;
  t6.endsWith("/") && (t6 = t6.slice(0, -1));
  let o10 = `${t6}`;
  if (t6.startsWith("https://t.me")) {
    const i8 = t6.includes("?") ? "&startapp=" : "?startapp=";
    o10 = `${o10}${i8}${Yn2(r6, true)}`;
  } else o10 = `${o10}/wc?${r6}`;
  return o10;
}
function Fn2(t6) {
  let e10 = "_self";
  Zn2() ? e10 = "_top" : (zn2() || t6.startsWith("https://") || t6.startsWith("http://")) && (e10 = "_blank"), window.open(t6, e10, "noreferrer noopener");
}
async function Oi(t6, e10) {
  let n11 = "";
  try {
    if (Tt2() && (n11 = localStorage.getItem(e10), n11)) return n11;
    n11 = await t6.getItem(e10);
  } catch (r6) {
    console.error(r6);
  }
  return n11;
}
function Ai(t6, e10) {
  if (!t6.includes(e10)) return null;
  const n11 = t6.split(/([&,?,=])/), r6 = n11.indexOf(e10);
  return n11[r6 + 2];
}
function Bi() {
  return typeof crypto < "u" && crypto != null && crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/gu, (t6) => {
    const e10 = Math.random() * 16 | 0;
    return (t6 === "x" ? e10 : e10 & 3 | 8).toString(16);
  });
}
function Ii() {
  return typeof process < "u" && process.env.IS_VITEST === "true";
}
function zn2() {
  return typeof window < "u" && (!!window.TelegramWebviewProxy || !!window.Telegram || !!window.TelegramWebviewProxyProto);
}
function Zn2() {
  try {
    return window.self !== window.top;
  } catch {
    return false;
  }
}
function Yn2(t6, e10 = false) {
  const n11 = Buffer.from(t6).toString("base64");
  return e10 ? n11.replace(/[=]/g, "") : n11;
}
function je2(t6) {
  return Buffer.from(t6, "base64").toString("utf-8");
}
function Ni(t6) {
  return new Promise((e10) => setTimeout(e10, t6));
}
function Wt2(t6) {
  if (!Number.isSafeInteger(t6) || t6 < 0) throw new Error("positive integer expected, got " + t6);
}
function Ui(t6) {
  return t6 instanceof Uint8Array || ArrayBuffer.isView(t6) && t6.constructor.name === "Uint8Array";
}
function Xt2(t6, ...e10) {
  if (!Ui(t6)) throw new Error("Uint8Array expected");
  if (e10.length > 0 && !e10.includes(t6.length)) throw new Error("Uint8Array expected of length " + e10 + ", got length=" + t6.length);
}
function Ce2(t6) {
  if (typeof t6 != "function" || typeof t6.create != "function") throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Wt2(t6.outputLen), Wt2(t6.blockLen);
}
function Rt2(t6, e10 = true) {
  if (t6.destroyed) throw new Error("Hash instance has been destroyed");
  if (e10 && t6.finished) throw new Error("Hash#digest() has already been called");
}
function Gn2(t6, e10) {
  Xt2(t6);
  const n11 = e10.outputLen;
  if (t6.length < n11) throw new Error("digestInto() expects output buffer of length at least " + n11);
}
var le2 = BigInt(2 ** 32 - 1);
var Wn2 = BigInt(32);
function Ti(t6, e10 = false) {
  return e10 ? { h: Number(t6 & le2), l: Number(t6 >> Wn2 & le2) } : { h: Number(t6 >> Wn2 & le2) | 0, l: Number(t6 & le2) | 0 };
}
function Ri(t6, e10 = false) {
  let n11 = new Uint32Array(t6.length), r6 = new Uint32Array(t6.length);
  for (let o10 = 0; o10 < t6.length; o10++) {
    const { h: i8, l: s8 } = Ti(t6[o10], e10);
    [n11[o10], r6[o10]] = [i8, s8];
  }
  return [n11, r6];
}
var _i = (t6, e10, n11) => t6 << n11 | e10 >>> 32 - n11;
var $i = (t6, e10, n11) => e10 << n11 | t6 >>> 32 - n11;
var Li = (t6, e10, n11) => e10 << n11 - 32 | t6 >>> 64 - n11;
var ji = (t6, e10, n11) => t6 << n11 - 32 | e10 >>> 64 - n11;
var _t2 = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
function Ci(t6) {
  return new Uint32Array(t6.buffer, t6.byteOffset, Math.floor(t6.byteLength / 4));
}
function Pe2(t6) {
  return new DataView(t6.buffer, t6.byteOffset, t6.byteLength);
}
function ct2(t6, e10) {
  return t6 << 32 - e10 | t6 >>> e10;
}
var Xn2 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function Pi(t6) {
  return t6 << 24 & 4278190080 | t6 << 8 & 16711680 | t6 >>> 8 & 65280 | t6 >>> 24 & 255;
}
function Jn2(t6) {
  for (let e10 = 0; e10 < t6.length; e10++) t6[e10] = Pi(t6[e10]);
}
function ki(t6) {
  if (typeof t6 != "string") throw new Error("utf8ToBytes expected string, got " + typeof t6);
  return new Uint8Array(new TextEncoder().encode(t6));
}
function $t2(t6) {
  return typeof t6 == "string" && (t6 = ki(t6)), Xt2(t6), t6;
}
function Vi(...t6) {
  let e10 = 0;
  for (let r6 = 0; r6 < t6.length; r6++) {
    const o10 = t6[r6];
    Xt2(o10), e10 += o10.length;
  }
  const n11 = new Uint8Array(e10);
  for (let r6 = 0, o10 = 0; r6 < t6.length; r6++) {
    const i8 = t6[r6];
    n11.set(i8, o10), o10 += i8.length;
  }
  return n11;
}
var ke2 = class {
  clone() {
    return this._cloneInto();
  }
};
function Qn2(t6) {
  const e10 = (r6) => t6().update($t2(r6)).digest(), n11 = t6();
  return e10.outputLen = n11.outputLen, e10.blockLen = n11.blockLen, e10.create = () => t6(), e10;
}
function Lt2(t6 = 32) {
  if (_t2 && typeof _t2.getRandomValues == "function") return _t2.getRandomValues(new Uint8Array(t6));
  if (_t2 && typeof _t2.randomBytes == "function") return _t2.randomBytes(t6);
  throw new Error("crypto.getRandomValues must be defined");
}
var tr2 = [];
var er2 = [];
var nr2 = [];
var Mi = BigInt(0);
var Jt2 = BigInt(1);
var Di = BigInt(2);
var Hi = BigInt(7);
var qi = BigInt(256);
var Ki = BigInt(113);
for (let t6 = 0, e10 = Jt2, n11 = 1, r6 = 0; t6 < 24; t6++) {
  [n11, r6] = [r6, (2 * n11 + 3 * r6) % 5], tr2.push(2 * (5 * r6 + n11)), er2.push((t6 + 1) * (t6 + 2) / 2 % 64);
  let o10 = Mi;
  for (let i8 = 0; i8 < 7; i8++) e10 = (e10 << Jt2 ^ (e10 >> Hi) * Ki) % qi, e10 & Di && (o10 ^= Jt2 << (Jt2 << BigInt(i8)) - Jt2);
  nr2.push(o10);
}
var [Fi, zi] = Ri(nr2, true);
var rr2 = (t6, e10, n11) => n11 > 32 ? Li(t6, e10, n11) : _i(t6, e10, n11);
var or3 = (t6, e10, n11) => n11 > 32 ? ji(t6, e10, n11) : $i(t6, e10, n11);
function Zi(t6, e10 = 24) {
  const n11 = new Uint32Array(10);
  for (let r6 = 24 - e10; r6 < 24; r6++) {
    for (let s8 = 0; s8 < 10; s8++) n11[s8] = t6[s8] ^ t6[s8 + 10] ^ t6[s8 + 20] ^ t6[s8 + 30] ^ t6[s8 + 40];
    for (let s8 = 0; s8 < 10; s8 += 2) {
      const c9 = (s8 + 8) % 10, a5 = (s8 + 2) % 10, u4 = n11[a5], l12 = n11[a5 + 1], f6 = rr2(u4, l12, 1) ^ n11[c9], h8 = or3(u4, l12, 1) ^ n11[c9 + 1];
      for (let y7 = 0; y7 < 50; y7 += 10) t6[s8 + y7] ^= f6, t6[s8 + y7 + 1] ^= h8;
    }
    let o10 = t6[2], i8 = t6[3];
    for (let s8 = 0; s8 < 24; s8++) {
      const c9 = er2[s8], a5 = rr2(o10, i8, c9), u4 = or3(o10, i8, c9), l12 = tr2[s8];
      o10 = t6[l12], i8 = t6[l12 + 1], t6[l12] = a5, t6[l12 + 1] = u4;
    }
    for (let s8 = 0; s8 < 50; s8 += 10) {
      for (let c9 = 0; c9 < 10; c9++) n11[c9] = t6[s8 + c9];
      for (let c9 = 0; c9 < 10; c9++) t6[s8 + c9] ^= ~n11[(c9 + 2) % 10] & n11[(c9 + 4) % 10];
    }
    t6[0] ^= Fi[r6], t6[1] ^= zi[r6];
  }
  n11.fill(0);
}
var En2 = class _En extends ke2 {
  constructor(e10, n11, r6, o10 = false, i8 = 24) {
    if (super(), this.blockLen = e10, this.suffix = n11, this.outputLen = r6, this.enableXOF = o10, this.rounds = i8, this.pos = 0, this.posOut = 0, this.finished = false, this.destroyed = false, Wt2(r6), 0 >= this.blockLen || this.blockLen >= 200) throw new Error("Sha3 supports only keccak-f1600 function");
    this.state = new Uint8Array(200), this.state32 = Ci(this.state);
  }
  keccak() {
    Xn2 || Jn2(this.state32), Zi(this.state32, this.rounds), Xn2 || Jn2(this.state32), this.posOut = 0, this.pos = 0;
  }
  update(e10) {
    Rt2(this);
    const { blockLen: n11, state: r6 } = this;
    e10 = $t2(e10);
    const o10 = e10.length;
    for (let i8 = 0; i8 < o10; ) {
      const s8 = Math.min(n11 - this.pos, o10 - i8);
      for (let c9 = 0; c9 < s8; c9++) r6[this.pos++] ^= e10[i8++];
      this.pos === n11 && this.keccak();
    }
    return this;
  }
  finish() {
    if (this.finished) return;
    this.finished = true;
    const { state: e10, suffix: n11, pos: r6, blockLen: o10 } = this;
    e10[r6] ^= n11, (n11 & 128) !== 0 && r6 === o10 - 1 && this.keccak(), e10[o10 - 1] ^= 128, this.keccak();
  }
  writeInto(e10) {
    Rt2(this, false), Xt2(e10), this.finish();
    const n11 = this.state, { blockLen: r6 } = this;
    for (let o10 = 0, i8 = e10.length; o10 < i8; ) {
      this.posOut >= r6 && this.keccak();
      const s8 = Math.min(r6 - this.posOut, i8 - o10);
      e10.set(n11.subarray(this.posOut, this.posOut + s8), o10), this.posOut += s8, o10 += s8;
    }
    return e10;
  }
  xofInto(e10) {
    if (!this.enableXOF) throw new Error("XOF is not possible for this instance");
    return this.writeInto(e10);
  }
  xof(e10) {
    return Wt2(e10), this.xofInto(new Uint8Array(e10));
  }
  digestInto(e10) {
    if (Gn2(e10, this), this.finished) throw new Error("digest() was already called");
    return this.writeInto(e10), this.destroy(), e10;
  }
  digest() {
    return this.digestInto(new Uint8Array(this.outputLen));
  }
  destroy() {
    this.destroyed = true, this.state.fill(0);
  }
  _cloneInto(e10) {
    const { blockLen: n11, suffix: r6, outputLen: o10, rounds: i8, enableXOF: s8 } = this;
    return e10 || (e10 = new _En(n11, r6, o10, s8, i8)), e10.state32.set(this.state32), e10.pos = this.pos, e10.posOut = this.posOut, e10.finished = this.finished, e10.rounds = i8, e10.suffix = r6, e10.outputLen = o10, e10.enableXOF = s8, e10.destroyed = this.destroyed, e10;
  }
};
var Yi = (t6, e10, n11) => Qn2(() => new En2(e10, t6, n11));
var Gi = Yi(1, 136, 256 / 8);
var Wi = "https://rpc.walletconnect.org/v1";
function Ve2(t6) {
  const e10 = `Ethereum Signed Message:
${t6.length}`, n11 = new TextEncoder().encode(e10 + t6);
  return "0x" + Buffer.from(Gi(n11)).toString("hex");
}
async function ir2(t6, e10, n11, r6, o10, i8) {
  switch (n11.t) {
    case "eip191":
      return await sr2(t6, e10, n11.s);
    case "eip1271":
      return await cr2(t6, e10, n11.s, r6, o10, i8);
    default:
      throw new Error(`verifySignature failed: Attempted to verify CacaoSignature with unknown type: ${n11.t}`);
  }
}
async function sr2(t6, e10, n11) {
  return (await recoverAddress({ hash: Ve2(e10), signature: n11 })).toLowerCase() === t6.toLowerCase();
}
async function cr2(t6, e10, n11, r6, o10, i8) {
  const s8 = Ne2(r6);
  if (!s8.namespace || !s8.reference) throw new Error(`isValidEip1271Signature failed: chainId must be in CAIP-2 format, received: ${r6}`);
  try {
    const c9 = "0x1626ba7e", a5 = "0000000000000000000000000000000000000000000000000000000000000040", u4 = "0000000000000000000000000000000000000000000000000000000000000041", l12 = n11.substring(2), f6 = Ve2(e10).substring(2), h8 = c9 + f6 + a5 + u4 + l12, y7 = await fetch(`${i8 || Wi}/?chainId=${r6}&projectId=${o10}`, { method: "POST", body: JSON.stringify({ id: Xi(), jsonrpc: "2.0", method: "eth_call", params: [{ to: t6, data: h8 }, "latest"] }) }), { result: E6 } = await y7.json();
    return E6 ? E6.slice(0, c9.length).toLowerCase() === c9.toLowerCase() : false;
  } catch (c9) {
    return console.error("isValidEip1271Signature: ", c9), false;
  }
}
function Xi() {
  return Date.now() + Math.floor(Math.random() * 1e3);
}
function Ji(t6) {
  const e10 = atob(t6), n11 = new Uint8Array(e10.length);
  for (let s8 = 0; s8 < e10.length; s8++) n11[s8] = e10.charCodeAt(s8);
  const r6 = n11[0];
  if (r6 === 0) throw new Error("No signatures found");
  const o10 = 1 + r6 * 64;
  if (n11.length < o10) throw new Error("Transaction data too short for claimed signature count");
  if (n11.length < 100) throw new Error("Transaction too short");
  const i8 = Buffer.from(t6, "base64").slice(1, 65);
  return esm_default2.encode(i8);
}
var Qi = Object.defineProperty;
var ts = Object.defineProperties;
var es = Object.getOwnPropertyDescriptors;
var ar2 = Object.getOwnPropertySymbols;
var ns = Object.prototype.hasOwnProperty;
var rs = Object.prototype.propertyIsEnumerable;
var ur2 = (t6, e10, n11) => e10 in t6 ? Qi(t6, e10, { enumerable: true, configurable: true, writable: true, value: n11 }) : t6[e10] = n11;
var Me2 = (t6, e10) => {
  for (var n11 in e10 || (e10 = {})) ns.call(e10, n11) && ur2(t6, n11, e10[n11]);
  if (ar2) for (var n11 of ar2(e10)) rs.call(e10, n11) && ur2(t6, n11, e10[n11]);
  return t6;
};
var fr2 = (t6, e10) => ts(t6, es(e10));
var os = "did:pkh:";
var de2 = (t6) => t6?.split(":");
var lr2 = (t6) => {
  const e10 = t6 && de2(t6);
  if (e10) return t6.includes(os) ? e10[3] : e10[1];
};
var dr2 = (t6) => {
  const e10 = t6 && de2(t6);
  if (e10) return e10[2] + ":" + e10[3];
};
var De2 = (t6) => {
  const e10 = t6 && de2(t6);
  if (e10) return e10.pop();
};
async function is(t6) {
  const { cacao: e10, projectId: n11 } = t6, { s: r6, p: o10 } = e10, i8 = hr2(o10, o10.iss), s8 = De2(o10.iss);
  return await ir2(s8, i8, r6, dr2(o10.iss), n11);
}
var hr2 = (t6, e10) => {
  const n11 = `${t6.domain} wants you to sign in with your Ethereum account:`, r6 = De2(e10);
  if (!t6.aud && !t6.uri) throw new Error("Either `aud` or `uri` is required to construct the message");
  let o10 = t6.statement || void 0;
  const i8 = `URI: ${t6.aud || t6.uri}`, s8 = `Version: ${t6.version}`, c9 = `Chain ID: ${lr2(e10)}`, a5 = `Nonce: ${t6.nonce}`, u4 = `Issued At: ${t6.iat}`, l12 = t6.exp ? `Expiration Time: ${t6.exp}` : void 0, f6 = t6.nbf ? `Not Before: ${t6.nbf}` : void 0, h8 = t6.requestId ? `Request ID: ${t6.requestId}` : void 0, y7 = t6.resources ? `Resources:${t6.resources.map((p5) => `
- ${p5}`).join("")}` : void 0, E6 = pe2(t6.resources);
  if (E6) {
    const p5 = yt2(E6);
    o10 = Ke2(o10, p5);
  }
  return [n11, r6, "", o10, "", i8, s8, c9, a5, u4, l12, f6, h8, y7].filter((p5) => p5 != null).join(`
`);
};
function mr2(t6) {
  return Buffer.from(JSON.stringify(t6)).toString("base64");
}
function wr2(t6) {
  return JSON.parse(Buffer.from(t6, "base64").toString("utf-8"));
}
function at(t6) {
  if (!t6) throw new Error("No recap provided, value is undefined");
  if (!t6.att) throw new Error("No `att` property found");
  const e10 = Object.keys(t6.att);
  if (!(e10 != null && e10.length)) throw new Error("No resources found in `att` property");
  e10.forEach((n11) => {
    const r6 = t6.att[n11];
    if (Array.isArray(r6)) throw new Error(`Resource must be an object: ${n11}`);
    if (typeof r6 != "object") throw new Error(`Resource must be an object: ${n11}`);
    if (!Object.keys(r6).length) throw new Error(`Resource object is empty: ${n11}`);
    Object.keys(r6).forEach((o10) => {
      const i8 = r6[o10];
      if (!Array.isArray(i8)) throw new Error(`Ability limits ${o10} must be an array of objects, found: ${i8}`);
      if (!i8.length) throw new Error(`Value of ${o10} is empty array, must be an array with objects`);
      i8.forEach((s8) => {
        if (typeof s8 != "object") throw new Error(`Ability limits (${o10}) must be an array of objects, found: ${s8}`);
      });
    });
  });
}
function br2(t6, e10, n11, r6 = {}) {
  return n11?.sort((o10, i8) => o10.localeCompare(i8)), { att: { [t6]: He2(e10, n11, r6) } };
}
function He2(t6, e10, n11 = {}) {
  e10 = e10?.sort((o10, i8) => o10.localeCompare(i8));
  const r6 = e10.map((o10) => ({ [`${t6}/${o10}`]: [n11] }));
  return Object.assign({}, ...r6);
}
function he2(t6) {
  return at(t6), `urn:recap:${mr2(t6).replace(/=/g, "")}`;
}
function yt2(t6) {
  const e10 = wr2(t6.replace("urn:recap:", ""));
  return at(e10), e10;
}
function fs(t6, e10, n11) {
  const r6 = br2(t6, e10, n11);
  return he2(r6);
}
function qe2(t6) {
  return t6 && t6.includes("urn:recap:");
}
function ls(t6, e10) {
  const n11 = yt2(t6), r6 = yt2(e10), o10 = vr2(n11, r6);
  return he2(o10);
}
function vr2(t6, e10) {
  at(t6), at(e10);
  const n11 = Object.keys(t6.att).concat(Object.keys(e10.att)).sort((o10, i8) => o10.localeCompare(i8)), r6 = { att: {} };
  return n11.forEach((o10) => {
    var i8, s8;
    Object.keys(((i8 = t6.att) == null ? void 0 : i8[o10]) || {}).concat(Object.keys(((s8 = e10.att) == null ? void 0 : s8[o10]) || {})).sort((c9, a5) => c9.localeCompare(a5)).forEach((c9) => {
      var a5, u4;
      r6.att[o10] = fr2(Me2({}, r6.att[o10]), { [c9]: ((a5 = t6.att[o10]) == null ? void 0 : a5[c9]) || ((u4 = e10.att[o10]) == null ? void 0 : u4[c9]) });
    });
  }), r6;
}
function Ke2(t6 = "", e10) {
  at(e10);
  const n11 = "I further authorize the stated URI to perform the following actions on my behalf: ";
  if (t6.includes(n11)) return t6;
  const r6 = [];
  let o10 = 0;
  Object.keys(e10.att).forEach((c9) => {
    const a5 = Object.keys(e10.att[c9]).map((f6) => ({ ability: f6.split("/")[0], action: f6.split("/")[1] }));
    a5.sort((f6, h8) => f6.action.localeCompare(h8.action));
    const u4 = {};
    a5.forEach((f6) => {
      u4[f6.ability] || (u4[f6.ability] = []), u4[f6.ability].push(f6.action);
    });
    const l12 = Object.keys(u4).map((f6) => (o10++, `(${o10}) '${f6}': '${u4[f6].join("', '")}' for '${c9}'.`));
    r6.push(l12.join(", ").replace(".,", "."));
  });
  const i8 = r6.join(" "), s8 = `${n11}${i8}`;
  return `${t6 ? t6 + " " : ""}${s8}`;
}
function ds(t6) {
  var e10;
  const n11 = yt2(t6);
  at(n11);
  const r6 = (e10 = n11.att) == null ? void 0 : e10.eip155;
  return r6 ? Object.keys(r6).map((o10) => o10.split("/")[1]) : [];
}
function hs(t6) {
  const e10 = yt2(t6);
  at(e10);
  const n11 = [];
  return Object.values(e10.att).forEach((r6) => {
    Object.values(r6).forEach((o10) => {
      var i8;
      (i8 = o10?.[0]) != null && i8.chains && n11.push(o10[0].chains);
    });
  }), [...new Set(n11.flat())];
}
function pe2(t6) {
  if (!t6) return;
  const e10 = t6?.[t6.length - 1];
  return qe2(e10) ? e10 : void 0;
}
function Fe(t6) {
  if (!Number.isSafeInteger(t6) || t6 < 0) throw new Error("positive integer expected, got " + t6);
}
function Sr2(t6) {
  return t6 instanceof Uint8Array || ArrayBuffer.isView(t6) && t6.constructor.name === "Uint8Array";
}
function tt(t6, ...e10) {
  if (!Sr2(t6)) throw new Error("Uint8Array expected");
  if (e10.length > 0 && !e10.includes(t6.length)) throw new Error("Uint8Array expected of length " + e10 + ", got length=" + t6.length);
}
function Or2(t6, e10 = true) {
  if (t6.destroyed) throw new Error("Hash instance has been destroyed");
  if (e10 && t6.finished) throw new Error("Hash#digest() has already been called");
}
function ps(t6, e10) {
  tt(t6);
  const n11 = e10.outputLen;
  if (t6.length < n11) throw new Error("digestInto() expects output buffer of length at least " + n11);
}
function Ar2(t6) {
  if (typeof t6 != "boolean") throw new Error(`boolean expected, not ${t6}`);
}
var mt = (t6) => new Uint32Array(t6.buffer, t6.byteOffset, Math.floor(t6.byteLength / 4));
var gs = (t6) => new DataView(t6.buffer, t6.byteOffset, t6.byteLength);
var ys = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!ys) throw new Error("Non little-endian hardware is not supported");
function ms(t6) {
  if (typeof t6 != "string") throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(t6));
}
function ze2(t6) {
  if (typeof t6 == "string") t6 = ms(t6);
  else if (Sr2(t6)) t6 = Ze2(t6);
  else throw new Error("Uint8Array expected, got " + typeof t6);
  return t6;
}
function ws(t6, e10) {
  if (e10 == null || typeof e10 != "object") throw new Error("options must be defined");
  return Object.assign(t6, e10);
}
function bs(t6, e10) {
  if (t6.length !== e10.length) return false;
  let n11 = 0;
  for (let r6 = 0; r6 < t6.length; r6++) n11 |= t6[r6] ^ e10[r6];
  return n11 === 0;
}
var Es = (t6, e10) => {
  function n11(r6, ...o10) {
    if (tt(r6), t6.nonceLength !== void 0) {
      const l12 = o10[0];
      if (!l12) throw new Error("nonce / iv required");
      t6.varSizeNonce ? tt(l12) : tt(l12, t6.nonceLength);
    }
    const i8 = t6.tagLength;
    i8 && o10[1] !== void 0 && tt(o10[1]);
    const s8 = e10(r6, ...o10), c9 = (l12, f6) => {
      if (f6 !== void 0) {
        if (l12 !== 2) throw new Error("cipher output not supported");
        tt(f6);
      }
    };
    let a5 = false;
    return { encrypt(l12, f6) {
      if (a5) throw new Error("cannot encrypt() twice with same key + nonce");
      return a5 = true, tt(l12), c9(s8.encrypt.length, f6), s8.encrypt(l12, f6);
    }, decrypt(l12, f6) {
      if (tt(l12), i8 && l12.length < i8) throw new Error("invalid ciphertext length: smaller than tagLength=" + i8);
      return c9(s8.decrypt.length, f6), s8.decrypt(l12, f6);
    } };
  }
  return Object.assign(n11, t6), n11;
};
function Br2(t6, e10, n11 = true) {
  if (e10 === void 0) return new Uint8Array(t6);
  if (e10.length !== t6) throw new Error("invalid output length, expected " + t6 + ", got: " + e10.length);
  if (n11 && !vs(e10)) throw new Error("invalid output, must be aligned");
  return e10;
}
function Ir2(t6, e10, n11, r6) {
  if (typeof t6.setBigUint64 == "function") return t6.setBigUint64(e10, n11, r6);
  const o10 = BigInt(32), i8 = BigInt(4294967295), s8 = Number(n11 >> o10 & i8), c9 = Number(n11 & i8), a5 = r6 ? 4 : 0, u4 = r6 ? 0 : 4;
  t6.setUint32(e10 + a5, s8, r6), t6.setUint32(e10 + u4, c9, r6);
}
function vs(t6) {
  return t6.byteOffset % 4 === 0;
}
function Ze2(t6) {
  return Uint8Array.from(t6);
}
function jt2(...t6) {
  for (let e10 = 0; e10 < t6.length; e10++) t6[e10].fill(0);
}
var Nr2 = (t6) => Uint8Array.from(t6.split("").map((e10) => e10.charCodeAt(0)));
var xs = Nr2("expand 16-byte k");
var Ss = Nr2("expand 32-byte k");
var Os = mt(xs);
var As = mt(Ss);
function V2(t6, e10) {
  return t6 << e10 | t6 >>> 32 - e10;
}
function Ye2(t6) {
  return t6.byteOffset % 4 === 0;
}
var ge2 = 64;
var Bs = 16;
var Ur2 = 2 ** 32 - 1;
var Tr2 = new Uint32Array();
function Is(t6, e10, n11, r6, o10, i8, s8, c9) {
  const a5 = o10.length, u4 = new Uint8Array(ge2), l12 = mt(u4), f6 = Ye2(o10) && Ye2(i8), h8 = f6 ? mt(o10) : Tr2, y7 = f6 ? mt(i8) : Tr2;
  for (let E6 = 0; E6 < a5; s8++) {
    if (t6(e10, n11, r6, l12, s8, c9), s8 >= Ur2) throw new Error("arx: counter overflow");
    const p5 = Math.min(ge2, a5 - E6);
    if (f6 && p5 === ge2) {
      const d6 = E6 / 4;
      if (E6 % 4 !== 0) throw new Error("arx: invalid block position");
      for (let v7 = 0, m4; v7 < Bs; v7++) m4 = d6 + v7, y7[m4] = h8[m4] ^ l12[v7];
      E6 += ge2;
      continue;
    }
    for (let d6 = 0, v7; d6 < p5; d6++) v7 = E6 + d6, i8[v7] = o10[v7] ^ u4[d6];
    E6 += p5;
  }
}
function Ns(t6, e10) {
  const { allowShortKeys: n11, extendNonceFn: r6, counterLength: o10, counterRight: i8, rounds: s8 } = ws({ allowShortKeys: false, counterLength: 8, counterRight: false, rounds: 20 }, e10);
  if (typeof t6 != "function") throw new Error("core must be a function");
  return Fe(o10), Fe(s8), Ar2(i8), Ar2(n11), (c9, a5, u4, l12, f6 = 0) => {
    tt(c9), tt(a5), tt(u4);
    const h8 = u4.length;
    if (l12 === void 0 && (l12 = new Uint8Array(h8)), tt(l12), Fe(f6), f6 < 0 || f6 >= Ur2) throw new Error("arx: counter overflow");
    if (l12.length < h8) throw new Error(`arx: output (${l12.length}) is shorter than data (${h8})`);
    const y7 = [];
    let E6 = c9.length, p5, d6;
    if (E6 === 32) y7.push(p5 = Ze2(c9)), d6 = As;
    else if (E6 === 16 && n11) p5 = new Uint8Array(32), p5.set(c9), p5.set(c9, 16), d6 = Os, y7.push(p5);
    else throw new Error(`arx: invalid 32-byte key, got length=${E6}`);
    Ye2(a5) || y7.push(a5 = Ze2(a5));
    const v7 = mt(p5);
    if (r6) {
      if (a5.length !== 24) throw new Error("arx: extended nonce must be 24 bytes");
      r6(d6, v7, mt(a5.subarray(0, 16)), v7), a5 = a5.subarray(16);
    }
    const m4 = 16 - o10;
    if (m4 !== a5.length) throw new Error(`arx: nonce must be ${m4} or 16 bytes`);
    if (m4 !== 12) {
      const N12 = new Uint8Array(12);
      N12.set(a5, i8 ? 0 : 12 - a5.length), a5 = N12, y7.push(a5);
    }
    const O5 = mt(a5);
    return Is(t6, d6, v7, O5, u4, l12, f6, s8), jt2(...y7), l12;
  };
}
var F = (t6, e10) => t6[e10++] & 255 | (t6[e10++] & 255) << 8;
var Us = class {
  constructor(e10) {
    this.blockLen = 16, this.outputLen = 16, this.buffer = new Uint8Array(16), this.r = new Uint16Array(10), this.h = new Uint16Array(10), this.pad = new Uint16Array(8), this.pos = 0, this.finished = false, e10 = ze2(e10), tt(e10, 32);
    const n11 = F(e10, 0), r6 = F(e10, 2), o10 = F(e10, 4), i8 = F(e10, 6), s8 = F(e10, 8), c9 = F(e10, 10), a5 = F(e10, 12), u4 = F(e10, 14);
    this.r[0] = n11 & 8191, this.r[1] = (n11 >>> 13 | r6 << 3) & 8191, this.r[2] = (r6 >>> 10 | o10 << 6) & 7939, this.r[3] = (o10 >>> 7 | i8 << 9) & 8191, this.r[4] = (i8 >>> 4 | s8 << 12) & 255, this.r[5] = s8 >>> 1 & 8190, this.r[6] = (s8 >>> 14 | c9 << 2) & 8191, this.r[7] = (c9 >>> 11 | a5 << 5) & 8065, this.r[8] = (a5 >>> 8 | u4 << 8) & 8191, this.r[9] = u4 >>> 5 & 127;
    for (let l12 = 0; l12 < 8; l12++) this.pad[l12] = F(e10, 16 + 2 * l12);
  }
  process(e10, n11, r6 = false) {
    const o10 = r6 ? 0 : 2048, { h: i8, r: s8 } = this, c9 = s8[0], a5 = s8[1], u4 = s8[2], l12 = s8[3], f6 = s8[4], h8 = s8[5], y7 = s8[6], E6 = s8[7], p5 = s8[8], d6 = s8[9], v7 = F(e10, n11 + 0), m4 = F(e10, n11 + 2), O5 = F(e10, n11 + 4), N12 = F(e10, n11 + 6), $4 = F(e10, n11 + 8), B4 = F(e10, n11 + 10), A4 = F(e10, n11 + 12), T4 = F(e10, n11 + 14);
    let S6 = i8[0] + (v7 & 8191), L4 = i8[1] + ((v7 >>> 13 | m4 << 3) & 8191), U3 = i8[2] + ((m4 >>> 10 | O5 << 6) & 8191), _4 = i8[3] + ((O5 >>> 7 | N12 << 9) & 8191), j3 = i8[4] + ((N12 >>> 4 | $4 << 12) & 8191), g4 = i8[5] + ($4 >>> 1 & 8191), w5 = i8[6] + (($4 >>> 14 | B4 << 2) & 8191), b6 = i8[7] + ((B4 >>> 11 | A4 << 5) & 8191), I4 = i8[8] + ((A4 >>> 8 | T4 << 8) & 8191), R4 = i8[9] + (T4 >>> 5 | o10), x5 = 0, C6 = x5 + S6 * c9 + L4 * (5 * d6) + U3 * (5 * p5) + _4 * (5 * E6) + j3 * (5 * y7);
    x5 = C6 >>> 13, C6 &= 8191, C6 += g4 * (5 * h8) + w5 * (5 * f6) + b6 * (5 * l12) + I4 * (5 * u4) + R4 * (5 * a5), x5 += C6 >>> 13, C6 &= 8191;
    let P5 = x5 + S6 * a5 + L4 * c9 + U3 * (5 * d6) + _4 * (5 * p5) + j3 * (5 * E6);
    x5 = P5 >>> 13, P5 &= 8191, P5 += g4 * (5 * y7) + w5 * (5 * h8) + b6 * (5 * f6) + I4 * (5 * l12) + R4 * (5 * u4), x5 += P5 >>> 13, P5 &= 8191;
    let k7 = x5 + S6 * u4 + L4 * a5 + U3 * c9 + _4 * (5 * d6) + j3 * (5 * p5);
    x5 = k7 >>> 13, k7 &= 8191, k7 += g4 * (5 * E6) + w5 * (5 * y7) + b6 * (5 * h8) + I4 * (5 * f6) + R4 * (5 * l12), x5 += k7 >>> 13, k7 &= 8191;
    let M5 = x5 + S6 * l12 + L4 * u4 + U3 * a5 + _4 * c9 + j3 * (5 * d6);
    x5 = M5 >>> 13, M5 &= 8191, M5 += g4 * (5 * p5) + w5 * (5 * E6) + b6 * (5 * y7) + I4 * (5 * h8) + R4 * (5 * f6), x5 += M5 >>> 13, M5 &= 8191;
    let D3 = x5 + S6 * f6 + L4 * l12 + U3 * u4 + _4 * a5 + j3 * c9;
    x5 = D3 >>> 13, D3 &= 8191, D3 += g4 * (5 * d6) + w5 * (5 * p5) + b6 * (5 * E6) + I4 * (5 * y7) + R4 * (5 * h8), x5 += D3 >>> 13, D3 &= 8191;
    let z5 = x5 + S6 * h8 + L4 * f6 + U3 * l12 + _4 * u4 + j3 * a5;
    x5 = z5 >>> 13, z5 &= 8191, z5 += g4 * c9 + w5 * (5 * d6) + b6 * (5 * p5) + I4 * (5 * E6) + R4 * (5 * y7), x5 += z5 >>> 13, z5 &= 8191;
    let Z3 = x5 + S6 * y7 + L4 * h8 + U3 * f6 + _4 * l12 + j3 * u4;
    x5 = Z3 >>> 13, Z3 &= 8191, Z3 += g4 * a5 + w5 * c9 + b6 * (5 * d6) + I4 * (5 * p5) + R4 * (5 * E6), x5 += Z3 >>> 13, Z3 &= 8191;
    let st = x5 + S6 * E6 + L4 * y7 + U3 * h8 + _4 * f6 + j3 * l12;
    x5 = st >>> 13, st &= 8191, st += g4 * u4 + w5 * a5 + b6 * c9 + I4 * (5 * d6) + R4 * (5 * p5), x5 += st >>> 13, st &= 8191;
    let W3 = x5 + S6 * p5 + L4 * E6 + U3 * y7 + _4 * h8 + j3 * f6;
    x5 = W3 >>> 13, W3 &= 8191, W3 += g4 * l12 + w5 * u4 + b6 * a5 + I4 * c9 + R4 * (5 * d6), x5 += W3 >>> 13, W3 &= 8191;
    let J4 = x5 + S6 * d6 + L4 * p5 + U3 * E6 + _4 * y7 + j3 * h8;
    x5 = J4 >>> 13, J4 &= 8191, J4 += g4 * f6 + w5 * l12 + b6 * u4 + I4 * a5 + R4 * c9, x5 += J4 >>> 13, J4 &= 8191, x5 = (x5 << 2) + x5 | 0, x5 = x5 + C6 | 0, C6 = x5 & 8191, x5 = x5 >>> 13, P5 += x5, i8[0] = C6, i8[1] = P5, i8[2] = k7, i8[3] = M5, i8[4] = D3, i8[5] = z5, i8[6] = Z3, i8[7] = st, i8[8] = W3, i8[9] = J4;
  }
  finalize() {
    const { h: e10, pad: n11 } = this, r6 = new Uint16Array(10);
    let o10 = e10[1] >>> 13;
    e10[1] &= 8191;
    for (let c9 = 2; c9 < 10; c9++) e10[c9] += o10, o10 = e10[c9] >>> 13, e10[c9] &= 8191;
    e10[0] += o10 * 5, o10 = e10[0] >>> 13, e10[0] &= 8191, e10[1] += o10, o10 = e10[1] >>> 13, e10[1] &= 8191, e10[2] += o10, r6[0] = e10[0] + 5, o10 = r6[0] >>> 13, r6[0] &= 8191;
    for (let c9 = 1; c9 < 10; c9++) r6[c9] = e10[c9] + o10, o10 = r6[c9] >>> 13, r6[c9] &= 8191;
    r6[9] -= 8192;
    let i8 = (o10 ^ 1) - 1;
    for (let c9 = 0; c9 < 10; c9++) r6[c9] &= i8;
    i8 = ~i8;
    for (let c9 = 0; c9 < 10; c9++) e10[c9] = e10[c9] & i8 | r6[c9];
    e10[0] = (e10[0] | e10[1] << 13) & 65535, e10[1] = (e10[1] >>> 3 | e10[2] << 10) & 65535, e10[2] = (e10[2] >>> 6 | e10[3] << 7) & 65535, e10[3] = (e10[3] >>> 9 | e10[4] << 4) & 65535, e10[4] = (e10[4] >>> 12 | e10[5] << 1 | e10[6] << 14) & 65535, e10[5] = (e10[6] >>> 2 | e10[7] << 11) & 65535, e10[6] = (e10[7] >>> 5 | e10[8] << 8) & 65535, e10[7] = (e10[8] >>> 8 | e10[9] << 5) & 65535;
    let s8 = e10[0] + n11[0];
    e10[0] = s8 & 65535;
    for (let c9 = 1; c9 < 8; c9++) s8 = (e10[c9] + n11[c9] | 0) + (s8 >>> 16) | 0, e10[c9] = s8 & 65535;
    jt2(r6);
  }
  update(e10) {
    Or2(this);
    const { buffer: n11, blockLen: r6 } = this;
    e10 = ze2(e10);
    const o10 = e10.length;
    for (let i8 = 0; i8 < o10; ) {
      const s8 = Math.min(r6 - this.pos, o10 - i8);
      if (s8 === r6) {
        for (; r6 <= o10 - i8; i8 += r6) this.process(e10, i8);
        continue;
      }
      n11.set(e10.subarray(i8, i8 + s8), this.pos), this.pos += s8, i8 += s8, this.pos === r6 && (this.process(n11, 0, false), this.pos = 0);
    }
    return this;
  }
  destroy() {
    jt2(this.h, this.r, this.buffer, this.pad);
  }
  digestInto(e10) {
    Or2(this), ps(e10, this), this.finished = true;
    const { buffer: n11, h: r6 } = this;
    let { pos: o10 } = this;
    if (o10) {
      for (n11[o10++] = 1; o10 < 16; o10++) n11[o10] = 0;
      this.process(n11, 0, true);
    }
    this.finalize();
    let i8 = 0;
    for (let s8 = 0; s8 < 8; s8++) e10[i8++] = r6[s8] >>> 0, e10[i8++] = r6[s8] >>> 8;
    return e10;
  }
  digest() {
    const { buffer: e10, outputLen: n11 } = this;
    this.digestInto(e10);
    const r6 = e10.slice(0, n11);
    return this.destroy(), r6;
  }
};
function Ts(t6) {
  const e10 = (r6, o10) => t6(o10).update(ze2(r6)).digest(), n11 = t6(new Uint8Array(32));
  return e10.outputLen = n11.outputLen, e10.blockLen = n11.blockLen, e10.create = (r6) => t6(r6), e10;
}
var Rs = Ts((t6) => new Us(t6));
function _s(t6, e10, n11, r6, o10, i8 = 20) {
  let s8 = t6[0], c9 = t6[1], a5 = t6[2], u4 = t6[3], l12 = e10[0], f6 = e10[1], h8 = e10[2], y7 = e10[3], E6 = e10[4], p5 = e10[5], d6 = e10[6], v7 = e10[7], m4 = o10, O5 = n11[0], N12 = n11[1], $4 = n11[2], B4 = s8, A4 = c9, T4 = a5, S6 = u4, L4 = l12, U3 = f6, _4 = h8, j3 = y7, g4 = E6, w5 = p5, b6 = d6, I4 = v7, R4 = m4, x5 = O5, C6 = N12, P5 = $4;
  for (let M5 = 0; M5 < i8; M5 += 2) B4 = B4 + L4 | 0, R4 = V2(R4 ^ B4, 16), g4 = g4 + R4 | 0, L4 = V2(L4 ^ g4, 12), B4 = B4 + L4 | 0, R4 = V2(R4 ^ B4, 8), g4 = g4 + R4 | 0, L4 = V2(L4 ^ g4, 7), A4 = A4 + U3 | 0, x5 = V2(x5 ^ A4, 16), w5 = w5 + x5 | 0, U3 = V2(U3 ^ w5, 12), A4 = A4 + U3 | 0, x5 = V2(x5 ^ A4, 8), w5 = w5 + x5 | 0, U3 = V2(U3 ^ w5, 7), T4 = T4 + _4 | 0, C6 = V2(C6 ^ T4, 16), b6 = b6 + C6 | 0, _4 = V2(_4 ^ b6, 12), T4 = T4 + _4 | 0, C6 = V2(C6 ^ T4, 8), b6 = b6 + C6 | 0, _4 = V2(_4 ^ b6, 7), S6 = S6 + j3 | 0, P5 = V2(P5 ^ S6, 16), I4 = I4 + P5 | 0, j3 = V2(j3 ^ I4, 12), S6 = S6 + j3 | 0, P5 = V2(P5 ^ S6, 8), I4 = I4 + P5 | 0, j3 = V2(j3 ^ I4, 7), B4 = B4 + U3 | 0, P5 = V2(P5 ^ B4, 16), b6 = b6 + P5 | 0, U3 = V2(U3 ^ b6, 12), B4 = B4 + U3 | 0, P5 = V2(P5 ^ B4, 8), b6 = b6 + P5 | 0, U3 = V2(U3 ^ b6, 7), A4 = A4 + _4 | 0, R4 = V2(R4 ^ A4, 16), I4 = I4 + R4 | 0, _4 = V2(_4 ^ I4, 12), A4 = A4 + _4 | 0, R4 = V2(R4 ^ A4, 8), I4 = I4 + R4 | 0, _4 = V2(_4 ^ I4, 7), T4 = T4 + j3 | 0, x5 = V2(x5 ^ T4, 16), g4 = g4 + x5 | 0, j3 = V2(j3 ^ g4, 12), T4 = T4 + j3 | 0, x5 = V2(x5 ^ T4, 8), g4 = g4 + x5 | 0, j3 = V2(j3 ^ g4, 7), S6 = S6 + L4 | 0, C6 = V2(C6 ^ S6, 16), w5 = w5 + C6 | 0, L4 = V2(L4 ^ w5, 12), S6 = S6 + L4 | 0, C6 = V2(C6 ^ S6, 8), w5 = w5 + C6 | 0, L4 = V2(L4 ^ w5, 7);
  let k7 = 0;
  r6[k7++] = s8 + B4 | 0, r6[k7++] = c9 + A4 | 0, r6[k7++] = a5 + T4 | 0, r6[k7++] = u4 + S6 | 0, r6[k7++] = l12 + L4 | 0, r6[k7++] = f6 + U3 | 0, r6[k7++] = h8 + _4 | 0, r6[k7++] = y7 + j3 | 0, r6[k7++] = E6 + g4 | 0, r6[k7++] = p5 + w5 | 0, r6[k7++] = d6 + b6 | 0, r6[k7++] = v7 + I4 | 0, r6[k7++] = m4 + R4 | 0, r6[k7++] = O5 + x5 | 0, r6[k7++] = N12 + C6 | 0, r6[k7++] = $4 + P5 | 0;
}
var $s = Ns(_s, { counterRight: false, counterLength: 4, allowShortKeys: false });
var Ls = new Uint8Array(16);
var Rr2 = (t6, e10) => {
  t6.update(e10);
  const n11 = e10.length % 16;
  n11 && t6.update(Ls.subarray(n11));
};
var js = new Uint8Array(32);
function _r2(t6, e10, n11, r6, o10) {
  const i8 = t6(e10, n11, js), s8 = Rs.create(i8);
  o10 && Rr2(s8, o10), Rr2(s8, r6);
  const c9 = new Uint8Array(16), a5 = gs(c9);
  Ir2(a5, 0, BigInt(o10 ? o10.length : 0), true), Ir2(a5, 8, BigInt(r6.length), true), s8.update(c9);
  const u4 = s8.digest();
  return jt2(i8, c9), u4;
}
var Cs = (t6) => (e10, n11, r6) => ({ encrypt(i8, s8) {
  const c9 = i8.length;
  s8 = Br2(c9 + 16, s8, false), s8.set(i8);
  const a5 = s8.subarray(0, -16);
  t6(e10, n11, a5, a5, 1);
  const u4 = _r2(t6, e10, n11, a5, r6);
  return s8.set(u4, c9), jt2(u4), s8;
}, decrypt(i8, s8) {
  s8 = Br2(i8.length - 16, s8, false);
  const c9 = i8.subarray(0, -16), a5 = i8.subarray(-16), u4 = _r2(t6, e10, n11, c9, r6);
  if (!bs(a5, u4)) throw new Error("invalid tag");
  return s8.set(i8.subarray(0, -16)), t6(e10, n11, s8, s8, 1), jt2(u4), s8;
} });
var $r2 = Es({ blockSize: 64, nonceLength: 12, tagLength: 16 }, Cs($s));
var Lr2 = class extends ke2 {
  constructor(e10, n11) {
    super(), this.finished = false, this.destroyed = false, Ce2(e10);
    const r6 = $t2(n11);
    if (this.iHash = e10.create(), typeof this.iHash.update != "function") throw new Error("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const o10 = this.blockLen, i8 = new Uint8Array(o10);
    i8.set(r6.length > o10 ? e10.create().update(r6).digest() : r6);
    for (let s8 = 0; s8 < i8.length; s8++) i8[s8] ^= 54;
    this.iHash.update(i8), this.oHash = e10.create();
    for (let s8 = 0; s8 < i8.length; s8++) i8[s8] ^= 106;
    this.oHash.update(i8), i8.fill(0);
  }
  update(e10) {
    return Rt2(this), this.iHash.update(e10), this;
  }
  digestInto(e10) {
    Rt2(this), Xt2(e10, this.outputLen), this.finished = true, this.iHash.digestInto(e10), this.oHash.update(e10), this.oHash.digestInto(e10), this.destroy();
  }
  digest() {
    const e10 = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e10), e10;
  }
  _cloneInto(e10) {
    e10 || (e10 = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n11, iHash: r6, finished: o10, destroyed: i8, blockLen: s8, outputLen: c9 } = this;
    return e10 = e10, e10.finished = o10, e10.destroyed = i8, e10.blockLen = s8, e10.outputLen = c9, e10.oHash = n11._cloneInto(e10.oHash), e10.iHash = r6._cloneInto(e10.iHash), e10;
  }
  destroy() {
    this.destroyed = true, this.oHash.destroy(), this.iHash.destroy();
  }
};
var ye2 = (t6, e10, n11) => new Lr2(t6, e10).update(n11).digest();
ye2.create = (t6, e10) => new Lr2(t6, e10);
function Ps(t6, e10, n11) {
  return Ce2(t6), n11 === void 0 && (n11 = new Uint8Array(t6.outputLen)), ye2(t6, $t2(n11), $t2(e10));
}
var Ge2 = new Uint8Array([0]);
var jr2 = new Uint8Array();
function ks(t6, e10, n11, r6 = 32) {
  if (Ce2(t6), Wt2(r6), r6 > 255 * t6.outputLen) throw new Error("Length should be <= 255*HashLen");
  const o10 = Math.ceil(r6 / t6.outputLen);
  n11 === void 0 && (n11 = jr2);
  const i8 = new Uint8Array(o10 * t6.outputLen), s8 = ye2.create(t6, e10), c9 = s8._cloneInto(), a5 = new Uint8Array(s8.outputLen);
  for (let u4 = 0; u4 < o10; u4++) Ge2[0] = u4 + 1, c9.update(u4 === 0 ? jr2 : a5).update(n11).update(Ge2).digestInto(a5), i8.set(a5, t6.outputLen * u4), s8._cloneInto(c9);
  return s8.destroy(), c9.destroy(), a5.fill(0), Ge2.fill(0), i8.slice(0, r6);
}
var Vs = (t6, e10, n11, r6, o10) => ks(t6, Ps(t6, e10, n11), r6, o10);
function Ms(t6, e10, n11, r6) {
  if (typeof t6.setBigUint64 == "function") return t6.setBigUint64(e10, n11, r6);
  const o10 = BigInt(32), i8 = BigInt(4294967295), s8 = Number(n11 >> o10 & i8), c9 = Number(n11 & i8), a5 = r6 ? 4 : 0, u4 = r6 ? 0 : 4;
  t6.setUint32(e10 + a5, s8, r6), t6.setUint32(e10 + u4, c9, r6);
}
function Ds(t6, e10, n11) {
  return t6 & e10 ^ ~t6 & n11;
}
function Hs(t6, e10, n11) {
  return t6 & e10 ^ t6 & n11 ^ e10 & n11;
}
var qs = class extends ke2 {
  constructor(e10, n11, r6, o10) {
    super(), this.blockLen = e10, this.outputLen = n11, this.padOffset = r6, this.isLE = o10, this.finished = false, this.length = 0, this.pos = 0, this.destroyed = false, this.buffer = new Uint8Array(e10), this.view = Pe2(this.buffer);
  }
  update(e10) {
    Rt2(this);
    const { view: n11, buffer: r6, blockLen: o10 } = this;
    e10 = $t2(e10);
    const i8 = e10.length;
    for (let s8 = 0; s8 < i8; ) {
      const c9 = Math.min(o10 - this.pos, i8 - s8);
      if (c9 === o10) {
        const a5 = Pe2(e10);
        for (; o10 <= i8 - s8; s8 += o10) this.process(a5, s8);
        continue;
      }
      r6.set(e10.subarray(s8, s8 + c9), this.pos), this.pos += c9, s8 += c9, this.pos === o10 && (this.process(n11, 0), this.pos = 0);
    }
    return this.length += e10.length, this.roundClean(), this;
  }
  digestInto(e10) {
    Rt2(this), Gn2(e10, this), this.finished = true;
    const { buffer: n11, view: r6, blockLen: o10, isLE: i8 } = this;
    let { pos: s8 } = this;
    n11[s8++] = 128, this.buffer.subarray(s8).fill(0), this.padOffset > o10 - s8 && (this.process(r6, 0), s8 = 0);
    for (let f6 = s8; f6 < o10; f6++) n11[f6] = 0;
    Ms(r6, o10 - 8, BigInt(this.length * 8), i8), this.process(r6, 0);
    const c9 = Pe2(e10), a5 = this.outputLen;
    if (a5 % 4) throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u4 = a5 / 4, l12 = this.get();
    if (u4 > l12.length) throw new Error("_sha2: outputLen bigger than state");
    for (let f6 = 0; f6 < u4; f6++) c9.setUint32(4 * f6, l12[f6], i8);
  }
  digest() {
    const { buffer: e10, outputLen: n11 } = this;
    this.digestInto(e10);
    const r6 = e10.slice(0, n11);
    return this.destroy(), r6;
  }
  _cloneInto(e10) {
    e10 || (e10 = new this.constructor()), e10.set(...this.get());
    const { blockLen: n11, buffer: r6, length: o10, finished: i8, destroyed: s8, pos: c9 } = this;
    return e10.length = o10, e10.pos = c9, e10.finished = i8, e10.destroyed = s8, o10 % n11 && e10.buffer.set(r6), e10;
  }
};
var Ks = new Uint32Array([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]);
var wt2 = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
var bt2 = new Uint32Array(64);
var Fs = class extends qs {
  constructor() {
    super(64, 32, 8, false), this.A = wt2[0] | 0, this.B = wt2[1] | 0, this.C = wt2[2] | 0, this.D = wt2[3] | 0, this.E = wt2[4] | 0, this.F = wt2[5] | 0, this.G = wt2[6] | 0, this.H = wt2[7] | 0;
  }
  get() {
    const { A: e10, B: n11, C: r6, D: o10, E: i8, F: s8, G: c9, H: a5 } = this;
    return [e10, n11, r6, o10, i8, s8, c9, a5];
  }
  set(e10, n11, r6, o10, i8, s8, c9, a5) {
    this.A = e10 | 0, this.B = n11 | 0, this.C = r6 | 0, this.D = o10 | 0, this.E = i8 | 0, this.F = s8 | 0, this.G = c9 | 0, this.H = a5 | 0;
  }
  process(e10, n11) {
    for (let f6 = 0; f6 < 16; f6++, n11 += 4) bt2[f6] = e10.getUint32(n11, false);
    for (let f6 = 16; f6 < 64; f6++) {
      const h8 = bt2[f6 - 15], y7 = bt2[f6 - 2], E6 = ct2(h8, 7) ^ ct2(h8, 18) ^ h8 >>> 3, p5 = ct2(y7, 17) ^ ct2(y7, 19) ^ y7 >>> 10;
      bt2[f6] = p5 + bt2[f6 - 7] + E6 + bt2[f6 - 16] | 0;
    }
    let { A: r6, B: o10, C: i8, D: s8, E: c9, F: a5, G: u4, H: l12 } = this;
    for (let f6 = 0; f6 < 64; f6++) {
      const h8 = ct2(c9, 6) ^ ct2(c9, 11) ^ ct2(c9, 25), y7 = l12 + h8 + Ds(c9, a5, u4) + Ks[f6] + bt2[f6] | 0, p5 = (ct2(r6, 2) ^ ct2(r6, 13) ^ ct2(r6, 22)) + Hs(r6, o10, i8) | 0;
      l12 = u4, u4 = a5, a5 = c9, c9 = s8 + y7 | 0, s8 = i8, i8 = o10, o10 = r6, r6 = y7 + p5 | 0;
    }
    r6 = r6 + this.A | 0, o10 = o10 + this.B | 0, i8 = i8 + this.C | 0, s8 = s8 + this.D | 0, c9 = c9 + this.E | 0, a5 = a5 + this.F | 0, u4 = u4 + this.G | 0, l12 = l12 + this.H | 0, this.set(r6, o10, i8, s8, c9, a5, u4, l12);
  }
  roundClean() {
    bt2.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
var Qt2 = Qn2(() => new Fs());
var me2 = BigInt(0);
var we2 = BigInt(1);
var zs = BigInt(2);
function St2(t6) {
  return t6 instanceof Uint8Array || ArrayBuffer.isView(t6) && t6.constructor.name === "Uint8Array";
}
function te2(t6) {
  if (!St2(t6)) throw new Error("Uint8Array expected");
}
function Ct(t6, e10) {
  if (typeof e10 != "boolean") throw new Error(t6 + " boolean expected, got " + e10);
}
var Zs = Array.from({ length: 256 }, (t6, e10) => e10.toString(16).padStart(2, "0"));
function Pt2(t6) {
  te2(t6);
  let e10 = "";
  for (let n11 = 0; n11 < t6.length; n11++) e10 += Zs[t6[n11]];
  return e10;
}
function kt2(t6) {
  const e10 = t6.toString(16);
  return e10.length & 1 ? "0" + e10 : e10;
}
function We2(t6) {
  if (typeof t6 != "string") throw new Error("hex string expected, got " + typeof t6);
  return t6 === "" ? me2 : BigInt("0x" + t6);
}
var ut2 = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
function Cr2(t6) {
  if (t6 >= ut2._0 && t6 <= ut2._9) return t6 - ut2._0;
  if (t6 >= ut2.A && t6 <= ut2.F) return t6 - (ut2.A - 10);
  if (t6 >= ut2.a && t6 <= ut2.f) return t6 - (ut2.a - 10);
}
function Vt2(t6) {
  if (typeof t6 != "string") throw new Error("hex string expected, got " + typeof t6);
  const e10 = t6.length, n11 = e10 / 2;
  if (e10 % 2) throw new Error("hex string expected, got unpadded hex of length " + e10);
  const r6 = new Uint8Array(n11);
  for (let o10 = 0, i8 = 0; o10 < n11; o10++, i8 += 2) {
    const s8 = Cr2(t6.charCodeAt(i8)), c9 = Cr2(t6.charCodeAt(i8 + 1));
    if (s8 === void 0 || c9 === void 0) {
      const a5 = t6[i8] + t6[i8 + 1];
      throw new Error('hex string expected, got non-hex character "' + a5 + '" at index ' + i8);
    }
    r6[o10] = s8 * 16 + c9;
  }
  return r6;
}
function Ot2(t6) {
  return We2(Pt2(t6));
}
function ee(t6) {
  return te2(t6), We2(Pt2(Uint8Array.from(t6).reverse()));
}
function Mt2(t6, e10) {
  return Vt2(t6.toString(16).padStart(e10 * 2, "0"));
}
function be2(t6, e10) {
  return Mt2(t6, e10).reverse();
}
function Ys(t6) {
  return Vt2(kt2(t6));
}
function et(t6, e10, n11) {
  let r6;
  if (typeof e10 == "string") try {
    r6 = Vt2(e10);
  } catch (i8) {
    throw new Error(t6 + " must be hex string or Uint8Array, cause: " + i8);
  }
  else if (St2(e10)) r6 = Uint8Array.from(e10);
  else throw new Error(t6 + " must be hex string or Uint8Array");
  const o10 = r6.length;
  if (typeof n11 == "number" && o10 !== n11) throw new Error(t6 + " of length " + n11 + " expected, got " + o10);
  return r6;
}
function ne(...t6) {
  let e10 = 0;
  for (let r6 = 0; r6 < t6.length; r6++) {
    const o10 = t6[r6];
    te2(o10), e10 += o10.length;
  }
  const n11 = new Uint8Array(e10);
  for (let r6 = 0, o10 = 0; r6 < t6.length; r6++) {
    const i8 = t6[r6];
    n11.set(i8, o10), o10 += i8.length;
  }
  return n11;
}
function Gs(t6, e10) {
  if (t6.length !== e10.length) return false;
  let n11 = 0;
  for (let r6 = 0; r6 < t6.length; r6++) n11 |= t6[r6] ^ e10[r6];
  return n11 === 0;
}
function Ws(t6) {
  if (typeof t6 != "string") throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(t6));
}
var Xe2 = (t6) => typeof t6 == "bigint" && me2 <= t6;
function Ee2(t6, e10, n11) {
  return Xe2(t6) && Xe2(e10) && Xe2(n11) && e10 <= t6 && t6 < n11;
}
function ft2(t6, e10, n11, r6) {
  if (!Ee2(e10, n11, r6)) throw new Error("expected valid " + t6 + ": " + n11 + " <= n < " + r6 + ", got " + e10);
}
function Pr2(t6) {
  let e10;
  for (e10 = 0; t6 > me2; t6 >>= we2, e10 += 1) ;
  return e10;
}
function Xs(t6, e10) {
  return t6 >> BigInt(e10) & we2;
}
function Js(t6, e10, n11) {
  return t6 | (n11 ? we2 : me2) << BigInt(e10);
}
var Je2 = (t6) => (zs << BigInt(t6 - 1)) - we2;
var Qe2 = (t6) => new Uint8Array(t6);
var kr2 = (t6) => Uint8Array.from(t6);
function Vr2(t6, e10, n11) {
  if (typeof t6 != "number" || t6 < 2) throw new Error("hashLen must be a number");
  if (typeof e10 != "number" || e10 < 2) throw new Error("qByteLen must be a number");
  if (typeof n11 != "function") throw new Error("hmacFn must be a function");
  let r6 = Qe2(t6), o10 = Qe2(t6), i8 = 0;
  const s8 = () => {
    r6.fill(1), o10.fill(0), i8 = 0;
  }, c9 = (...f6) => n11(o10, r6, ...f6), a5 = (f6 = Qe2()) => {
    o10 = c9(kr2([0]), f6), r6 = c9(), f6.length !== 0 && (o10 = c9(kr2([1]), f6), r6 = c9());
  }, u4 = () => {
    if (i8++ >= 1e3) throw new Error("drbg: tried 1000 values");
    let f6 = 0;
    const h8 = [];
    for (; f6 < e10; ) {
      r6 = c9();
      const y7 = r6.slice();
      h8.push(y7), f6 += r6.length;
    }
    return ne(...h8);
  };
  return (f6, h8) => {
    s8(), a5(f6);
    let y7;
    for (; !(y7 = h8(u4())); ) a5();
    return s8(), y7;
  };
}
var Qs = { bigint: (t6) => typeof t6 == "bigint", function: (t6) => typeof t6 == "function", boolean: (t6) => typeof t6 == "boolean", string: (t6) => typeof t6 == "string", stringOrUint8Array: (t6) => typeof t6 == "string" || St2(t6), isSafeInteger: (t6) => Number.isSafeInteger(t6), array: (t6) => Array.isArray(t6), field: (t6, e10) => e10.Fp.isValid(t6), hash: (t6) => typeof t6 == "function" && Number.isSafeInteger(t6.outputLen) };
function Dt2(t6, e10, n11 = {}) {
  const r6 = (o10, i8, s8) => {
    const c9 = Qs[i8];
    if (typeof c9 != "function") throw new Error("invalid validator function");
    const a5 = t6[o10];
    if (!(s8 && a5 === void 0) && !c9(a5, t6)) throw new Error("param " + String(o10) + " is invalid. Expected " + i8 + ", got " + a5);
  };
  for (const [o10, i8] of Object.entries(e10)) r6(o10, i8, false);
  for (const [o10, i8] of Object.entries(n11)) r6(o10, i8, true);
  return t6;
}
var tc = () => {
  throw new Error("not implemented");
};
function tn(t6) {
  const e10 = /* @__PURE__ */ new WeakMap();
  return (n11, ...r6) => {
    const o10 = e10.get(n11);
    if (o10 !== void 0) return o10;
    const i8 = t6(n11, ...r6);
    return e10.set(n11, i8), i8;
  };
}
var ec = Object.freeze({ __proto__: null, isBytes: St2, abytes: te2, abool: Ct, bytesToHex: Pt2, numberToHexUnpadded: kt2, hexToNumber: We2, hexToBytes: Vt2, bytesToNumberBE: Ot2, bytesToNumberLE: ee, numberToBytesBE: Mt2, numberToBytesLE: be2, numberToVarBytesBE: Ys, ensureBytes: et, concatBytes: ne, equalBytes: Gs, utf8ToBytes: Ws, inRange: Ee2, aInRange: ft2, bitLen: Pr2, bitGet: Xs, bitSet: Js, bitMask: Je2, createHmacDrbg: Vr2, validateObject: Dt2, notImplemented: tc, memoized: tn });
var q = BigInt(0);
var H2 = BigInt(1);
var At = BigInt(2);
var nc = BigInt(3);
var en2 = BigInt(4);
var Mr2 = BigInt(5);
var Dr2 = BigInt(8);
function X(t6, e10) {
  const n11 = t6 % e10;
  return n11 >= q ? n11 : e10 + n11;
}
function Hr2(t6, e10, n11) {
  if (e10 < q) throw new Error("invalid exponent, negatives unsupported");
  if (n11 <= q) throw new Error("invalid modulus");
  if (n11 === H2) return q;
  let r6 = H2;
  for (; e10 > q; ) e10 & H2 && (r6 = r6 * t6 % n11), t6 = t6 * t6 % n11, e10 >>= H2;
  return r6;
}
function it2(t6, e10, n11) {
  let r6 = t6;
  for (; e10-- > q; ) r6 *= r6, r6 %= n11;
  return r6;
}
function nn2(t6, e10) {
  if (t6 === q) throw new Error("invert: expected non-zero number");
  if (e10 <= q) throw new Error("invert: expected positive modulus, got " + e10);
  let n11 = X(t6, e10), r6 = e10, o10 = q, i8 = H2;
  for (; n11 !== q; ) {
    const c9 = r6 / n11, a5 = r6 % n11, u4 = o10 - i8 * c9;
    r6 = n11, n11 = a5, o10 = i8, i8 = u4;
  }
  if (r6 !== H2) throw new Error("invert: does not exist");
  return X(o10, e10);
}
function rc(t6) {
  const e10 = (t6 - H2) / At;
  let n11, r6, o10;
  for (n11 = t6 - H2, r6 = 0; n11 % At === q; n11 /= At, r6++) ;
  for (o10 = At; o10 < t6 && Hr2(o10, e10, t6) !== t6 - H2; o10++) if (o10 > 1e3) throw new Error("Cannot find square root: likely non-prime P");
  if (r6 === 1) {
    const s8 = (t6 + H2) / en2;
    return function(a5, u4) {
      const l12 = a5.pow(u4, s8);
      if (!a5.eql(a5.sqr(l12), u4)) throw new Error("Cannot find square root");
      return l12;
    };
  }
  const i8 = (n11 + H2) / At;
  return function(c9, a5) {
    if (c9.pow(a5, e10) === c9.neg(c9.ONE)) throw new Error("Cannot find square root");
    let u4 = r6, l12 = c9.pow(c9.mul(c9.ONE, o10), n11), f6 = c9.pow(a5, i8), h8 = c9.pow(a5, n11);
    for (; !c9.eql(h8, c9.ONE); ) {
      if (c9.eql(h8, c9.ZERO)) return c9.ZERO;
      let y7 = 1;
      for (let p5 = c9.sqr(h8); y7 < u4 && !c9.eql(p5, c9.ONE); y7++) p5 = c9.sqr(p5);
      const E6 = c9.pow(l12, H2 << BigInt(u4 - y7 - 1));
      l12 = c9.sqr(E6), f6 = c9.mul(f6, E6), h8 = c9.mul(h8, l12), u4 = y7;
    }
    return f6;
  };
}
function oc(t6) {
  if (t6 % en2 === nc) {
    const e10 = (t6 + H2) / en2;
    return function(r6, o10) {
      const i8 = r6.pow(o10, e10);
      if (!r6.eql(r6.sqr(i8), o10)) throw new Error("Cannot find square root");
      return i8;
    };
  }
  if (t6 % Dr2 === Mr2) {
    const e10 = (t6 - Mr2) / Dr2;
    return function(r6, o10) {
      const i8 = r6.mul(o10, At), s8 = r6.pow(i8, e10), c9 = r6.mul(o10, s8), a5 = r6.mul(r6.mul(c9, At), s8), u4 = r6.mul(c9, r6.sub(a5, r6.ONE));
      if (!r6.eql(r6.sqr(u4), o10)) throw new Error("Cannot find square root");
      return u4;
    };
  }
  return rc(t6);
}
var ic = ["create", "isValid", "is0", "neg", "inv", "sqrt", "sqr", "eql", "add", "sub", "mul", "pow", "div", "addN", "subN", "mulN", "sqrN"];
function sc(t6) {
  const e10 = { ORDER: "bigint", MASK: "bigint", BYTES: "isSafeInteger", BITS: "isSafeInteger" }, n11 = ic.reduce((r6, o10) => (r6[o10] = "function", r6), e10);
  return Dt2(t6, n11);
}
function cc(t6, e10, n11) {
  if (n11 < q) throw new Error("invalid exponent, negatives unsupported");
  if (n11 === q) return t6.ONE;
  if (n11 === H2) return e10;
  let r6 = t6.ONE, o10 = e10;
  for (; n11 > q; ) n11 & H2 && (r6 = t6.mul(r6, o10)), o10 = t6.sqr(o10), n11 >>= H2;
  return r6;
}
function ac(t6, e10) {
  const n11 = new Array(e10.length), r6 = e10.reduce((i8, s8, c9) => t6.is0(s8) ? i8 : (n11[c9] = i8, t6.mul(i8, s8)), t6.ONE), o10 = t6.inv(r6);
  return e10.reduceRight((i8, s8, c9) => t6.is0(s8) ? i8 : (n11[c9] = t6.mul(i8, n11[c9]), t6.mul(i8, s8)), o10), n11;
}
function qr2(t6, e10) {
  const n11 = e10 !== void 0 ? e10 : t6.toString(2).length, r6 = Math.ceil(n11 / 8);
  return { nBitLength: n11, nByteLength: r6 };
}
function Kr2(t6, e10, n11 = false, r6 = {}) {
  if (t6 <= q) throw new Error("invalid field: expected ORDER > 0, got " + t6);
  const { nBitLength: o10, nByteLength: i8 } = qr2(t6, e10);
  if (i8 > 2048) throw new Error("invalid field: expected ORDER of <= 2048 bytes");
  let s8;
  const c9 = Object.freeze({ ORDER: t6, isLE: n11, BITS: o10, BYTES: i8, MASK: Je2(o10), ZERO: q, ONE: H2, create: (a5) => X(a5, t6), isValid: (a5) => {
    if (typeof a5 != "bigint") throw new Error("invalid field element: expected bigint, got " + typeof a5);
    return q <= a5 && a5 < t6;
  }, is0: (a5) => a5 === q, isOdd: (a5) => (a5 & H2) === H2, neg: (a5) => X(-a5, t6), eql: (a5, u4) => a5 === u4, sqr: (a5) => X(a5 * a5, t6), add: (a5, u4) => X(a5 + u4, t6), sub: (a5, u4) => X(a5 - u4, t6), mul: (a5, u4) => X(a5 * u4, t6), pow: (a5, u4) => cc(c9, a5, u4), div: (a5, u4) => X(a5 * nn2(u4, t6), t6), sqrN: (a5) => a5 * a5, addN: (a5, u4) => a5 + u4, subN: (a5, u4) => a5 - u4, mulN: (a5, u4) => a5 * u4, inv: (a5) => nn2(a5, t6), sqrt: r6.sqrt || ((a5) => (s8 || (s8 = oc(t6)), s8(c9, a5))), invertBatch: (a5) => ac(c9, a5), cmov: (a5, u4, l12) => l12 ? u4 : a5, toBytes: (a5) => n11 ? be2(a5, i8) : Mt2(a5, i8), fromBytes: (a5) => {
    if (a5.length !== i8) throw new Error("Field.fromBytes: expected " + i8 + " bytes, got " + a5.length);
    return n11 ? ee(a5) : Ot2(a5);
  } });
  return Object.freeze(c9);
}
function Fr2(t6) {
  if (typeof t6 != "bigint") throw new Error("field order must be bigint");
  const e10 = t6.toString(2).length;
  return Math.ceil(e10 / 8);
}
function zr2(t6) {
  const e10 = Fr2(t6);
  return e10 + Math.ceil(e10 / 2);
}
function uc(t6, e10, n11 = false) {
  const r6 = t6.length, o10 = Fr2(e10), i8 = zr2(e10);
  if (r6 < 16 || r6 < i8 || r6 > 1024) throw new Error("expected " + i8 + "-1024 bytes of input, got " + r6);
  const s8 = n11 ? ee(t6) : Ot2(t6), c9 = X(s8, e10 - H2) + H2;
  return n11 ? be2(c9, o10) : Mt2(c9, o10);
}
var Zr2 = BigInt(0);
var ve2 = BigInt(1);
function rn2(t6, e10) {
  const n11 = e10.negate();
  return t6 ? n11 : e10;
}
function Yr2(t6, e10) {
  if (!Number.isSafeInteger(t6) || t6 <= 0 || t6 > e10) throw new Error("invalid window size, expected [1.." + e10 + "], got W=" + t6);
}
function on2(t6, e10) {
  Yr2(t6, e10);
  const n11 = Math.ceil(e10 / t6) + 1, r6 = 2 ** (t6 - 1);
  return { windows: n11, windowSize: r6 };
}
function fc(t6, e10) {
  if (!Array.isArray(t6)) throw new Error("array expected");
  t6.forEach((n11, r6) => {
    if (!(n11 instanceof e10)) throw new Error("invalid point at index " + r6);
  });
}
function lc(t6, e10) {
  if (!Array.isArray(t6)) throw new Error("array of scalars expected");
  t6.forEach((n11, r6) => {
    if (!e10.isValid(n11)) throw new Error("invalid scalar at index " + r6);
  });
}
var sn2 = /* @__PURE__ */ new WeakMap();
var Gr2 = /* @__PURE__ */ new WeakMap();
function cn(t6) {
  return Gr2.get(t6) || 1;
}
function dc(t6, e10) {
  return { constTimeNegate: rn2, hasPrecomputes(n11) {
    return cn(n11) !== 1;
  }, unsafeLadder(n11, r6, o10 = t6.ZERO) {
    let i8 = n11;
    for (; r6 > Zr2; ) r6 & ve2 && (o10 = o10.add(i8)), i8 = i8.double(), r6 >>= ve2;
    return o10;
  }, precomputeWindow(n11, r6) {
    const { windows: o10, windowSize: i8 } = on2(r6, e10), s8 = [];
    let c9 = n11, a5 = c9;
    for (let u4 = 0; u4 < o10; u4++) {
      a5 = c9, s8.push(a5);
      for (let l12 = 1; l12 < i8; l12++) a5 = a5.add(c9), s8.push(a5);
      c9 = a5.double();
    }
    return s8;
  }, wNAF(n11, r6, o10) {
    const { windows: i8, windowSize: s8 } = on2(n11, e10);
    let c9 = t6.ZERO, a5 = t6.BASE;
    const u4 = BigInt(2 ** n11 - 1), l12 = 2 ** n11, f6 = BigInt(n11);
    for (let h8 = 0; h8 < i8; h8++) {
      const y7 = h8 * s8;
      let E6 = Number(o10 & u4);
      o10 >>= f6, E6 > s8 && (E6 -= l12, o10 += ve2);
      const p5 = y7, d6 = y7 + Math.abs(E6) - 1, v7 = h8 % 2 !== 0, m4 = E6 < 0;
      E6 === 0 ? a5 = a5.add(rn2(v7, r6[p5])) : c9 = c9.add(rn2(m4, r6[d6]));
    }
    return { p: c9, f: a5 };
  }, wNAFUnsafe(n11, r6, o10, i8 = t6.ZERO) {
    const { windows: s8, windowSize: c9 } = on2(n11, e10), a5 = BigInt(2 ** n11 - 1), u4 = 2 ** n11, l12 = BigInt(n11);
    for (let f6 = 0; f6 < s8; f6++) {
      const h8 = f6 * c9;
      if (o10 === Zr2) break;
      let y7 = Number(o10 & a5);
      if (o10 >>= l12, y7 > c9 && (y7 -= u4, o10 += ve2), y7 === 0) continue;
      let E6 = r6[h8 + Math.abs(y7) - 1];
      y7 < 0 && (E6 = E6.negate()), i8 = i8.add(E6);
    }
    return i8;
  }, getPrecomputes(n11, r6, o10) {
    let i8 = sn2.get(r6);
    return i8 || (i8 = this.precomputeWindow(r6, n11), n11 !== 1 && sn2.set(r6, o10(i8))), i8;
  }, wNAFCached(n11, r6, o10) {
    const i8 = cn(n11);
    return this.wNAF(i8, this.getPrecomputes(i8, n11, o10), r6);
  }, wNAFCachedUnsafe(n11, r6, o10, i8) {
    const s8 = cn(n11);
    return s8 === 1 ? this.unsafeLadder(n11, r6, i8) : this.wNAFUnsafe(s8, this.getPrecomputes(s8, n11, o10), r6, i8);
  }, setWindowSize(n11, r6) {
    Yr2(r6, e10), Gr2.set(n11, r6), sn2.delete(n11);
  } };
}
function hc(t6, e10, n11, r6) {
  if (fc(n11, t6), lc(r6, e10), n11.length !== r6.length) throw new Error("arrays of points and scalars must have equal length");
  const o10 = t6.ZERO, i8 = Pr2(BigInt(n11.length)), s8 = i8 > 12 ? i8 - 3 : i8 > 4 ? i8 - 2 : i8 ? 2 : 1, c9 = (1 << s8) - 1, a5 = new Array(c9 + 1).fill(o10), u4 = Math.floor((e10.BITS - 1) / s8) * s8;
  let l12 = o10;
  for (let f6 = u4; f6 >= 0; f6 -= s8) {
    a5.fill(o10);
    for (let y7 = 0; y7 < r6.length; y7++) {
      const E6 = r6[y7], p5 = Number(E6 >> BigInt(f6) & BigInt(c9));
      a5[p5] = a5[p5].add(n11[y7]);
    }
    let h8 = o10;
    for (let y7 = a5.length - 1, E6 = o10; y7 > 0; y7--) E6 = E6.add(a5[y7]), h8 = h8.add(E6);
    if (l12 = l12.add(h8), f6 !== 0) for (let y7 = 0; y7 < s8; y7++) l12 = l12.double();
  }
  return l12;
}
function Wr2(t6) {
  return sc(t6.Fp), Dt2(t6, { n: "bigint", h: "bigint", Gx: "field", Gy: "field" }, { nBitLength: "isSafeInteger", nByteLength: "isSafeInteger" }), Object.freeze({ ...qr2(t6.n, t6.nBitLength), ...t6, p: t6.Fp.ORDER });
}
BigInt(0), BigInt(1), BigInt(2), BigInt(8);
var Ht2 = BigInt(0);
var an = BigInt(1);
function pc(t6) {
  return Dt2(t6, { a: "bigint" }, { montgomeryBits: "isSafeInteger", nByteLength: "isSafeInteger", adjustScalarBytes: "function", domain: "function", powPminus2: "function", Gu: "bigint" }), Object.freeze({ ...t6 });
}
function gc(t6) {
  const e10 = pc(t6), { P: n11 } = e10, r6 = (m4) => X(m4, n11), o10 = e10.montgomeryBits, i8 = Math.ceil(o10 / 8), s8 = e10.nByteLength, c9 = e10.adjustScalarBytes || ((m4) => m4), a5 = e10.powPminus2 || ((m4) => Hr2(m4, n11 - BigInt(2), n11));
  function u4(m4, O5, N12) {
    const $4 = r6(m4 * (O5 - N12));
    return O5 = r6(O5 - $4), N12 = r6(N12 + $4), [O5, N12];
  }
  const l12 = (e10.a - BigInt(2)) / BigInt(4);
  function f6(m4, O5) {
    ft2("u", m4, Ht2, n11), ft2("scalar", O5, Ht2, n11);
    const N12 = O5, $4 = m4;
    let B4 = an, A4 = Ht2, T4 = m4, S6 = an, L4 = Ht2, U3;
    for (let j3 = BigInt(o10 - 1); j3 >= Ht2; j3--) {
      const g4 = N12 >> j3 & an;
      L4 ^= g4, U3 = u4(L4, B4, T4), B4 = U3[0], T4 = U3[1], U3 = u4(L4, A4, S6), A4 = U3[0], S6 = U3[1], L4 = g4;
      const w5 = B4 + A4, b6 = r6(w5 * w5), I4 = B4 - A4, R4 = r6(I4 * I4), x5 = b6 - R4, C6 = T4 + S6, P5 = T4 - S6, k7 = r6(P5 * w5), M5 = r6(C6 * I4), D3 = k7 + M5, z5 = k7 - M5;
      T4 = r6(D3 * D3), S6 = r6($4 * r6(z5 * z5)), B4 = r6(b6 * R4), A4 = r6(x5 * (b6 + r6(l12 * x5)));
    }
    U3 = u4(L4, B4, T4), B4 = U3[0], T4 = U3[1], U3 = u4(L4, A4, S6), A4 = U3[0], S6 = U3[1];
    const _4 = a5(A4);
    return r6(B4 * _4);
  }
  function h8(m4) {
    return be2(r6(m4), i8);
  }
  function y7(m4) {
    const O5 = et("u coordinate", m4, i8);
    return s8 === 32 && (O5[31] &= 127), ee(O5);
  }
  function E6(m4) {
    const O5 = et("scalar", m4), N12 = O5.length;
    if (N12 !== i8 && N12 !== s8) {
      let $4 = "" + i8 + " or " + s8;
      throw new Error("invalid scalar, expected " + $4 + " bytes, got " + N12);
    }
    return ee(c9(O5));
  }
  function p5(m4, O5) {
    const N12 = y7(O5), $4 = E6(m4), B4 = f6(N12, $4);
    if (B4 === Ht2) throw new Error("invalid private or public key received");
    return h8(B4);
  }
  const d6 = h8(e10.Gu);
  function v7(m4) {
    return p5(m4, d6);
  }
  return { scalarMult: p5, scalarMultBase: v7, getSharedSecret: (m4, O5) => p5(m4, O5), getPublicKey: (m4) => v7(m4), utils: { randomPrivateKey: () => e10.randomBytes(e10.nByteLength) }, GuBytes: d6 };
}
var un = BigInt("57896044618658097711785492504343953926634992332820282019728792003956564819949");
BigInt(0);
var yc = BigInt(1);
var Xr2 = BigInt(2);
var mc = BigInt(3);
var wc = BigInt(5);
BigInt(8);
function bc(t6) {
  const e10 = BigInt(10), n11 = BigInt(20), r6 = BigInt(40), o10 = BigInt(80), i8 = un, c9 = t6 * t6 % i8 * t6 % i8, a5 = it2(c9, Xr2, i8) * c9 % i8, u4 = it2(a5, yc, i8) * t6 % i8, l12 = it2(u4, wc, i8) * u4 % i8, f6 = it2(l12, e10, i8) * l12 % i8, h8 = it2(f6, n11, i8) * f6 % i8, y7 = it2(h8, r6, i8) * h8 % i8, E6 = it2(y7, o10, i8) * y7 % i8, p5 = it2(E6, o10, i8) * y7 % i8, d6 = it2(p5, e10, i8) * l12 % i8;
  return { pow_p_5_8: it2(d6, Xr2, i8) * t6 % i8, b2: c9 };
}
function Ec(t6) {
  return t6[0] &= 248, t6[31] &= 127, t6[31] |= 64, t6;
}
var fn = gc({ P: un, a: BigInt(486662), montgomeryBits: 255, nByteLength: 32, Gu: BigInt(9), powPminus2: (t6) => {
  const e10 = un, { pow_p_5_8: n11, b2: r6 } = bc(t6);
  return X(it2(n11, mc, e10) * r6, e10);
}, adjustScalarBytes: Ec, randomBytes: Lt2 });
function Jr2(t6) {
  t6.lowS !== void 0 && Ct("lowS", t6.lowS), t6.prehash !== void 0 && Ct("prehash", t6.prehash);
}
function vc(t6) {
  const e10 = Wr2(t6);
  Dt2(e10, { a: "field", b: "field" }, { allowedPrivateKeyLengths: "array", wrapPrivateKey: "boolean", isTorsionFree: "function", clearCofactor: "function", allowInfinityPoint: "boolean", fromBytes: "function", toBytes: "function" });
  const { endo: n11, Fp: r6, a: o10 } = e10;
  if (n11) {
    if (!r6.eql(o10, r6.ZERO)) throw new Error("invalid endomorphism, can only be defined for Koblitz curves that have a=0");
    if (typeof n11 != "object" || typeof n11.beta != "bigint" || typeof n11.splitScalar != "function") throw new Error("invalid endomorphism, expected beta: bigint and splitScalar: function");
  }
  return Object.freeze({ ...e10 });
}
var { bytesToNumberBE: xc, hexToBytes: Sc } = ec;
var Oc = class extends Error {
  constructor(e10 = "") {
    super(e10);
  }
};
var lt2 = { Err: Oc, _tlv: { encode: (t6, e10) => {
  const { Err: n11 } = lt2;
  if (t6 < 0 || t6 > 256) throw new n11("tlv.encode: wrong tag");
  if (e10.length & 1) throw new n11("tlv.encode: unpadded data");
  const r6 = e10.length / 2, o10 = kt2(r6);
  if (o10.length / 2 & 128) throw new n11("tlv.encode: long form length too big");
  const i8 = r6 > 127 ? kt2(o10.length / 2 | 128) : "";
  return kt2(t6) + i8 + o10 + e10;
}, decode(t6, e10) {
  const { Err: n11 } = lt2;
  let r6 = 0;
  if (t6 < 0 || t6 > 256) throw new n11("tlv.encode: wrong tag");
  if (e10.length < 2 || e10[r6++] !== t6) throw new n11("tlv.decode: wrong tlv");
  const o10 = e10[r6++], i8 = !!(o10 & 128);
  let s8 = 0;
  if (!i8) s8 = o10;
  else {
    const a5 = o10 & 127;
    if (!a5) throw new n11("tlv.decode(long): indefinite length not supported");
    if (a5 > 4) throw new n11("tlv.decode(long): byte length is too big");
    const u4 = e10.subarray(r6, r6 + a5);
    if (u4.length !== a5) throw new n11("tlv.decode: length bytes not complete");
    if (u4[0] === 0) throw new n11("tlv.decode(long): zero leftmost byte");
    for (const l12 of u4) s8 = s8 << 8 | l12;
    if (r6 += a5, s8 < 128) throw new n11("tlv.decode(long): not minimal encoding");
  }
  const c9 = e10.subarray(r6, r6 + s8);
  if (c9.length !== s8) throw new n11("tlv.decode: wrong value length");
  return { v: c9, l: e10.subarray(r6 + s8) };
} }, _int: { encode(t6) {
  const { Err: e10 } = lt2;
  if (t6 < dt2) throw new e10("integer: negative integers are not allowed");
  let n11 = kt2(t6);
  if (Number.parseInt(n11[0], 16) & 8 && (n11 = "00" + n11), n11.length & 1) throw new e10("unexpected DER parsing assertion: unpadded hex");
  return n11;
}, decode(t6) {
  const { Err: e10 } = lt2;
  if (t6[0] & 128) throw new e10("invalid signature integer: negative");
  if (t6[0] === 0 && !(t6[1] & 128)) throw new e10("invalid signature integer: unnecessary leading zero");
  return xc(t6);
} }, toSig(t6) {
  const { Err: e10, _int: n11, _tlv: r6 } = lt2, o10 = typeof t6 == "string" ? Sc(t6) : t6;
  te2(o10);
  const { v: i8, l: s8 } = r6.decode(48, o10);
  if (s8.length) throw new e10("invalid signature: left bytes after parsing");
  const { v: c9, l: a5 } = r6.decode(2, i8), { v: u4, l: l12 } = r6.decode(2, a5);
  if (l12.length) throw new e10("invalid signature: left bytes after parsing");
  return { r: n11.decode(c9), s: n11.decode(u4) };
}, hexFromSig(t6) {
  const { _tlv: e10, _int: n11 } = lt2, r6 = e10.encode(2, n11.encode(t6.r)), o10 = e10.encode(2, n11.encode(t6.s)), i8 = r6 + o10;
  return e10.encode(48, i8);
} };
var dt2 = BigInt(0);
var K3 = BigInt(1);
BigInt(2);
var Qr2 = BigInt(3);
BigInt(4);
function Ac(t6) {
  const e10 = vc(t6), { Fp: n11 } = e10, r6 = Kr2(e10.n, e10.nBitLength), o10 = e10.toBytes || ((p5, d6, v7) => {
    const m4 = d6.toAffine();
    return ne(Uint8Array.from([4]), n11.toBytes(m4.x), n11.toBytes(m4.y));
  }), i8 = e10.fromBytes || ((p5) => {
    const d6 = p5.subarray(1), v7 = n11.fromBytes(d6.subarray(0, n11.BYTES)), m4 = n11.fromBytes(d6.subarray(n11.BYTES, 2 * n11.BYTES));
    return { x: v7, y: m4 };
  });
  function s8(p5) {
    const { a: d6, b: v7 } = e10, m4 = n11.sqr(p5), O5 = n11.mul(m4, p5);
    return n11.add(n11.add(O5, n11.mul(p5, d6)), v7);
  }
  if (!n11.eql(n11.sqr(e10.Gy), s8(e10.Gx))) throw new Error("bad generator point: equation left != right");
  function c9(p5) {
    return Ee2(p5, K3, e10.n);
  }
  function a5(p5) {
    const { allowedPrivateKeyLengths: d6, nByteLength: v7, wrapPrivateKey: m4, n: O5 } = e10;
    if (d6 && typeof p5 != "bigint") {
      if (St2(p5) && (p5 = Pt2(p5)), typeof p5 != "string" || !d6.includes(p5.length)) throw new Error("invalid private key");
      p5 = p5.padStart(v7 * 2, "0");
    }
    let N12;
    try {
      N12 = typeof p5 == "bigint" ? p5 : Ot2(et("private key", p5, v7));
    } catch {
      throw new Error("invalid private key, expected hex or " + v7 + " bytes, got " + typeof p5);
    }
    return m4 && (N12 = X(N12, O5)), ft2("private key", N12, K3, O5), N12;
  }
  function u4(p5) {
    if (!(p5 instanceof h8)) throw new Error("ProjectivePoint expected");
  }
  const l12 = tn((p5, d6) => {
    const { px: v7, py: m4, pz: O5 } = p5;
    if (n11.eql(O5, n11.ONE)) return { x: v7, y: m4 };
    const N12 = p5.is0();
    d6 == null && (d6 = N12 ? n11.ONE : n11.inv(O5));
    const $4 = n11.mul(v7, d6), B4 = n11.mul(m4, d6), A4 = n11.mul(O5, d6);
    if (N12) return { x: n11.ZERO, y: n11.ZERO };
    if (!n11.eql(A4, n11.ONE)) throw new Error("invZ was invalid");
    return { x: $4, y: B4 };
  }), f6 = tn((p5) => {
    if (p5.is0()) {
      if (e10.allowInfinityPoint && !n11.is0(p5.py)) return;
      throw new Error("bad point: ZERO");
    }
    const { x: d6, y: v7 } = p5.toAffine();
    if (!n11.isValid(d6) || !n11.isValid(v7)) throw new Error("bad point: x or y not FE");
    const m4 = n11.sqr(v7), O5 = s8(d6);
    if (!n11.eql(m4, O5)) throw new Error("bad point: equation left != right");
    if (!p5.isTorsionFree()) throw new Error("bad point: not in prime-order subgroup");
    return true;
  });
  class h8 {
    constructor(d6, v7, m4) {
      if (this.px = d6, this.py = v7, this.pz = m4, d6 == null || !n11.isValid(d6)) throw new Error("x required");
      if (v7 == null || !n11.isValid(v7)) throw new Error("y required");
      if (m4 == null || !n11.isValid(m4)) throw new Error("z required");
      Object.freeze(this);
    }
    static fromAffine(d6) {
      const { x: v7, y: m4 } = d6 || {};
      if (!d6 || !n11.isValid(v7) || !n11.isValid(m4)) throw new Error("invalid affine point");
      if (d6 instanceof h8) throw new Error("projective point not allowed");
      const O5 = (N12) => n11.eql(N12, n11.ZERO);
      return O5(v7) && O5(m4) ? h8.ZERO : new h8(v7, m4, n11.ONE);
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    static normalizeZ(d6) {
      const v7 = n11.invertBatch(d6.map((m4) => m4.pz));
      return d6.map((m4, O5) => m4.toAffine(v7[O5])).map(h8.fromAffine);
    }
    static fromHex(d6) {
      const v7 = h8.fromAffine(i8(et("pointHex", d6)));
      return v7.assertValidity(), v7;
    }
    static fromPrivateKey(d6) {
      return h8.BASE.multiply(a5(d6));
    }
    static msm(d6, v7) {
      return hc(h8, r6, d6, v7);
    }
    _setWindowSize(d6) {
      E6.setWindowSize(this, d6);
    }
    assertValidity() {
      f6(this);
    }
    hasEvenY() {
      const { y: d6 } = this.toAffine();
      if (n11.isOdd) return !n11.isOdd(d6);
      throw new Error("Field doesn't support isOdd");
    }
    equals(d6) {
      u4(d6);
      const { px: v7, py: m4, pz: O5 } = this, { px: N12, py: $4, pz: B4 } = d6, A4 = n11.eql(n11.mul(v7, B4), n11.mul(N12, O5)), T4 = n11.eql(n11.mul(m4, B4), n11.mul($4, O5));
      return A4 && T4;
    }
    negate() {
      return new h8(this.px, n11.neg(this.py), this.pz);
    }
    double() {
      const { a: d6, b: v7 } = e10, m4 = n11.mul(v7, Qr2), { px: O5, py: N12, pz: $4 } = this;
      let B4 = n11.ZERO, A4 = n11.ZERO, T4 = n11.ZERO, S6 = n11.mul(O5, O5), L4 = n11.mul(N12, N12), U3 = n11.mul($4, $4), _4 = n11.mul(O5, N12);
      return _4 = n11.add(_4, _4), T4 = n11.mul(O5, $4), T4 = n11.add(T4, T4), B4 = n11.mul(d6, T4), A4 = n11.mul(m4, U3), A4 = n11.add(B4, A4), B4 = n11.sub(L4, A4), A4 = n11.add(L4, A4), A4 = n11.mul(B4, A4), B4 = n11.mul(_4, B4), T4 = n11.mul(m4, T4), U3 = n11.mul(d6, U3), _4 = n11.sub(S6, U3), _4 = n11.mul(d6, _4), _4 = n11.add(_4, T4), T4 = n11.add(S6, S6), S6 = n11.add(T4, S6), S6 = n11.add(S6, U3), S6 = n11.mul(S6, _4), A4 = n11.add(A4, S6), U3 = n11.mul(N12, $4), U3 = n11.add(U3, U3), S6 = n11.mul(U3, _4), B4 = n11.sub(B4, S6), T4 = n11.mul(U3, L4), T4 = n11.add(T4, T4), T4 = n11.add(T4, T4), new h8(B4, A4, T4);
    }
    add(d6) {
      u4(d6);
      const { px: v7, py: m4, pz: O5 } = this, { px: N12, py: $4, pz: B4 } = d6;
      let A4 = n11.ZERO, T4 = n11.ZERO, S6 = n11.ZERO;
      const L4 = e10.a, U3 = n11.mul(e10.b, Qr2);
      let _4 = n11.mul(v7, N12), j3 = n11.mul(m4, $4), g4 = n11.mul(O5, B4), w5 = n11.add(v7, m4), b6 = n11.add(N12, $4);
      w5 = n11.mul(w5, b6), b6 = n11.add(_4, j3), w5 = n11.sub(w5, b6), b6 = n11.add(v7, O5);
      let I4 = n11.add(N12, B4);
      return b6 = n11.mul(b6, I4), I4 = n11.add(_4, g4), b6 = n11.sub(b6, I4), I4 = n11.add(m4, O5), A4 = n11.add($4, B4), I4 = n11.mul(I4, A4), A4 = n11.add(j3, g4), I4 = n11.sub(I4, A4), S6 = n11.mul(L4, b6), A4 = n11.mul(U3, g4), S6 = n11.add(A4, S6), A4 = n11.sub(j3, S6), S6 = n11.add(j3, S6), T4 = n11.mul(A4, S6), j3 = n11.add(_4, _4), j3 = n11.add(j3, _4), g4 = n11.mul(L4, g4), b6 = n11.mul(U3, b6), j3 = n11.add(j3, g4), g4 = n11.sub(_4, g4), g4 = n11.mul(L4, g4), b6 = n11.add(b6, g4), _4 = n11.mul(j3, b6), T4 = n11.add(T4, _4), _4 = n11.mul(I4, b6), A4 = n11.mul(w5, A4), A4 = n11.sub(A4, _4), _4 = n11.mul(w5, j3), S6 = n11.mul(I4, S6), S6 = n11.add(S6, _4), new h8(A4, T4, S6);
    }
    subtract(d6) {
      return this.add(d6.negate());
    }
    is0() {
      return this.equals(h8.ZERO);
    }
    wNAF(d6) {
      return E6.wNAFCached(this, d6, h8.normalizeZ);
    }
    multiplyUnsafe(d6) {
      const { endo: v7, n: m4 } = e10;
      ft2("scalar", d6, dt2, m4);
      const O5 = h8.ZERO;
      if (d6 === dt2) return O5;
      if (this.is0() || d6 === K3) return this;
      if (!v7 || E6.hasPrecomputes(this)) return E6.wNAFCachedUnsafe(this, d6, h8.normalizeZ);
      let { k1neg: N12, k1: $4, k2neg: B4, k2: A4 } = v7.splitScalar(d6), T4 = O5, S6 = O5, L4 = this;
      for (; $4 > dt2 || A4 > dt2; ) $4 & K3 && (T4 = T4.add(L4)), A4 & K3 && (S6 = S6.add(L4)), L4 = L4.double(), $4 >>= K3, A4 >>= K3;
      return N12 && (T4 = T4.negate()), B4 && (S6 = S6.negate()), S6 = new h8(n11.mul(S6.px, v7.beta), S6.py, S6.pz), T4.add(S6);
    }
    multiply(d6) {
      const { endo: v7, n: m4 } = e10;
      ft2("scalar", d6, K3, m4);
      let O5, N12;
      if (v7) {
        const { k1neg: $4, k1: B4, k2neg: A4, k2: T4 } = v7.splitScalar(d6);
        let { p: S6, f: L4 } = this.wNAF(B4), { p: U3, f: _4 } = this.wNAF(T4);
        S6 = E6.constTimeNegate($4, S6), U3 = E6.constTimeNegate(A4, U3), U3 = new h8(n11.mul(U3.px, v7.beta), U3.py, U3.pz), O5 = S6.add(U3), N12 = L4.add(_4);
      } else {
        const { p: $4, f: B4 } = this.wNAF(d6);
        O5 = $4, N12 = B4;
      }
      return h8.normalizeZ([O5, N12])[0];
    }
    multiplyAndAddUnsafe(d6, v7, m4) {
      const O5 = h8.BASE, N12 = (B4, A4) => A4 === dt2 || A4 === K3 || !B4.equals(O5) ? B4.multiplyUnsafe(A4) : B4.multiply(A4), $4 = N12(this, v7).add(N12(d6, m4));
      return $4.is0() ? void 0 : $4;
    }
    toAffine(d6) {
      return l12(this, d6);
    }
    isTorsionFree() {
      const { h: d6, isTorsionFree: v7 } = e10;
      if (d6 === K3) return true;
      if (v7) return v7(h8, this);
      throw new Error("isTorsionFree() has not been declared for the elliptic curve");
    }
    clearCofactor() {
      const { h: d6, clearCofactor: v7 } = e10;
      return d6 === K3 ? this : v7 ? v7(h8, this) : this.multiplyUnsafe(e10.h);
    }
    toRawBytes(d6 = true) {
      return Ct("isCompressed", d6), this.assertValidity(), o10(h8, this, d6);
    }
    toHex(d6 = true) {
      return Ct("isCompressed", d6), Pt2(this.toRawBytes(d6));
    }
  }
  h8.BASE = new h8(e10.Gx, e10.Gy, n11.ONE), h8.ZERO = new h8(n11.ZERO, n11.ONE, n11.ZERO);
  const y7 = e10.nBitLength, E6 = dc(h8, e10.endo ? Math.ceil(y7 / 2) : y7);
  return { CURVE: e10, ProjectivePoint: h8, normPrivateKeyToScalar: a5, weierstrassEquation: s8, isWithinCurveOrder: c9 };
}
function Bc(t6) {
  const e10 = Wr2(t6);
  return Dt2(e10, { hash: "hash", hmac: "function", randomBytes: "function" }, { bits2int: "function", bits2int_modN: "function", lowS: "boolean" }), Object.freeze({ lowS: true, ...e10 });
}
function Ic(t6) {
  const e10 = Bc(t6), { Fp: n11, n: r6 } = e10, o10 = n11.BYTES + 1, i8 = 2 * n11.BYTES + 1;
  function s8(g4) {
    return X(g4, r6);
  }
  function c9(g4) {
    return nn2(g4, r6);
  }
  const { ProjectivePoint: a5, normPrivateKeyToScalar: u4, weierstrassEquation: l12, isWithinCurveOrder: f6 } = Ac({ ...e10, toBytes(g4, w5, b6) {
    const I4 = w5.toAffine(), R4 = n11.toBytes(I4.x), x5 = ne;
    return Ct("isCompressed", b6), b6 ? x5(Uint8Array.from([w5.hasEvenY() ? 2 : 3]), R4) : x5(Uint8Array.from([4]), R4, n11.toBytes(I4.y));
  }, fromBytes(g4) {
    const w5 = g4.length, b6 = g4[0], I4 = g4.subarray(1);
    if (w5 === o10 && (b6 === 2 || b6 === 3)) {
      const R4 = Ot2(I4);
      if (!Ee2(R4, K3, n11.ORDER)) throw new Error("Point is not on curve");
      const x5 = l12(R4);
      let C6;
      try {
        C6 = n11.sqrt(x5);
      } catch (M5) {
        const D3 = M5 instanceof Error ? ": " + M5.message : "";
        throw new Error("Point is not on curve" + D3);
      }
      const P5 = (C6 & K3) === K3;
      return (b6 & 1) === 1 !== P5 && (C6 = n11.neg(C6)), { x: R4, y: C6 };
    } else if (w5 === i8 && b6 === 4) {
      const R4 = n11.fromBytes(I4.subarray(0, n11.BYTES)), x5 = n11.fromBytes(I4.subarray(n11.BYTES, 2 * n11.BYTES));
      return { x: R4, y: x5 };
    } else {
      const R4 = o10, x5 = i8;
      throw new Error("invalid Point, expected length of " + R4 + ", or uncompressed " + x5 + ", got " + w5);
    }
  } }), h8 = (g4) => Pt2(Mt2(g4, e10.nByteLength));
  function y7(g4) {
    const w5 = r6 >> K3;
    return g4 > w5;
  }
  function E6(g4) {
    return y7(g4) ? s8(-g4) : g4;
  }
  const p5 = (g4, w5, b6) => Ot2(g4.slice(w5, b6));
  class d6 {
    constructor(w5, b6, I4) {
      this.r = w5, this.s = b6, this.recovery = I4, this.assertValidity();
    }
    static fromCompact(w5) {
      const b6 = e10.nByteLength;
      return w5 = et("compactSignature", w5, b6 * 2), new d6(p5(w5, 0, b6), p5(w5, b6, 2 * b6));
    }
    static fromDER(w5) {
      const { r: b6, s: I4 } = lt2.toSig(et("DER", w5));
      return new d6(b6, I4);
    }
    assertValidity() {
      ft2("r", this.r, K3, r6), ft2("s", this.s, K3, r6);
    }
    addRecoveryBit(w5) {
      return new d6(this.r, this.s, w5);
    }
    recoverPublicKey(w5) {
      const { r: b6, s: I4, recovery: R4 } = this, x5 = B4(et("msgHash", w5));
      if (R4 == null || ![0, 1, 2, 3].includes(R4)) throw new Error("recovery id invalid");
      const C6 = R4 === 2 || R4 === 3 ? b6 + e10.n : b6;
      if (C6 >= n11.ORDER) throw new Error("recovery id 2 or 3 invalid");
      const P5 = (R4 & 1) === 0 ? "02" : "03", k7 = a5.fromHex(P5 + h8(C6)), M5 = c9(C6), D3 = s8(-x5 * M5), z5 = s8(I4 * M5), Z3 = a5.BASE.multiplyAndAddUnsafe(k7, D3, z5);
      if (!Z3) throw new Error("point at infinify");
      return Z3.assertValidity(), Z3;
    }
    hasHighS() {
      return y7(this.s);
    }
    normalizeS() {
      return this.hasHighS() ? new d6(this.r, s8(-this.s), this.recovery) : this;
    }
    toDERRawBytes() {
      return Vt2(this.toDERHex());
    }
    toDERHex() {
      return lt2.hexFromSig({ r: this.r, s: this.s });
    }
    toCompactRawBytes() {
      return Vt2(this.toCompactHex());
    }
    toCompactHex() {
      return h8(this.r) + h8(this.s);
    }
  }
  const v7 = { isValidPrivateKey(g4) {
    try {
      return u4(g4), true;
    } catch {
      return false;
    }
  }, normPrivateKeyToScalar: u4, randomPrivateKey: () => {
    const g4 = zr2(e10.n);
    return uc(e10.randomBytes(g4), e10.n);
  }, precompute(g4 = 8, w5 = a5.BASE) {
    return w5._setWindowSize(g4), w5.multiply(BigInt(3)), w5;
  } };
  function m4(g4, w5 = true) {
    return a5.fromPrivateKey(g4).toRawBytes(w5);
  }
  function O5(g4) {
    const w5 = St2(g4), b6 = typeof g4 == "string", I4 = (w5 || b6) && g4.length;
    return w5 ? I4 === o10 || I4 === i8 : b6 ? I4 === 2 * o10 || I4 === 2 * i8 : g4 instanceof a5;
  }
  function N12(g4, w5, b6 = true) {
    if (O5(g4)) throw new Error("first arg must be private key");
    if (!O5(w5)) throw new Error("second arg must be public key");
    return a5.fromHex(w5).multiply(u4(g4)).toRawBytes(b6);
  }
  const $4 = e10.bits2int || function(g4) {
    if (g4.length > 8192) throw new Error("input is too large");
    const w5 = Ot2(g4), b6 = g4.length * 8 - e10.nBitLength;
    return b6 > 0 ? w5 >> BigInt(b6) : w5;
  }, B4 = e10.bits2int_modN || function(g4) {
    return s8($4(g4));
  }, A4 = Je2(e10.nBitLength);
  function T4(g4) {
    return ft2("num < 2^" + e10.nBitLength, g4, dt2, A4), Mt2(g4, e10.nByteLength);
  }
  function S6(g4, w5, b6 = L4) {
    if (["recovered", "canonical"].some((W3) => W3 in b6)) throw new Error("sign() legacy options not supported");
    const { hash: I4, randomBytes: R4 } = e10;
    let { lowS: x5, prehash: C6, extraEntropy: P5 } = b6;
    x5 == null && (x5 = true), g4 = et("msgHash", g4), Jr2(b6), C6 && (g4 = et("prehashed msgHash", I4(g4)));
    const k7 = B4(g4), M5 = u4(w5), D3 = [T4(M5), T4(k7)];
    if (P5 != null && P5 !== false) {
      const W3 = P5 === true ? R4(n11.BYTES) : P5;
      D3.push(et("extraEntropy", W3));
    }
    const z5 = ne(...D3), Z3 = k7;
    function st(W3) {
      const J4 = $4(W3);
      if (!f6(J4)) return;
      const Be4 = c9(J4), zt3 = a5.BASE.multiply(J4).toAffine(), vt2 = s8(zt3.x);
      if (vt2 === dt2) return;
      const Zt3 = s8(Be4 * s8(Z3 + vt2 * M5));
      if (Zt3 === dt2) return;
      let Ut3 = (zt3.x === vt2 ? 0 : 2) | Number(zt3.y & K3), vn3 = Zt3;
      return x5 && y7(Zt3) && (vn3 = E6(Zt3), Ut3 ^= 1), new d6(vt2, vn3, Ut3);
    }
    return { seed: z5, k2sig: st };
  }
  const L4 = { lowS: e10.lowS, prehash: false }, U3 = { lowS: e10.lowS, prehash: false };
  function _4(g4, w5, b6 = L4) {
    const { seed: I4, k2sig: R4 } = S6(g4, w5, b6), x5 = e10;
    return Vr2(x5.hash.outputLen, x5.nByteLength, x5.hmac)(I4, R4);
  }
  a5.BASE._setWindowSize(8);
  function j3(g4, w5, b6, I4 = U3) {
    const R4 = g4;
    w5 = et("msgHash", w5), b6 = et("publicKey", b6);
    const { lowS: x5, prehash: C6, format: P5 } = I4;
    if (Jr2(I4), "strict" in I4) throw new Error("options.strict was renamed to lowS");
    if (P5 !== void 0 && P5 !== "compact" && P5 !== "der") throw new Error("format must be compact or der");
    const k7 = typeof R4 == "string" || St2(R4), M5 = !k7 && !P5 && typeof R4 == "object" && R4 !== null && typeof R4.r == "bigint" && typeof R4.s == "bigint";
    if (!k7 && !M5) throw new Error("invalid signature, expected Uint8Array, hex string or Signature instance");
    let D3, z5;
    try {
      if (M5 && (D3 = new d6(R4.r, R4.s)), k7) {
        try {
          P5 !== "compact" && (D3 = d6.fromDER(R4));
        } catch (Ut3) {
          if (!(Ut3 instanceof lt2.Err)) throw Ut3;
        }
        !D3 && P5 !== "der" && (D3 = d6.fromCompact(R4));
      }
      z5 = a5.fromHex(b6);
    } catch {
      return false;
    }
    if (!D3 || x5 && D3.hasHighS()) return false;
    C6 && (w5 = e10.hash(w5));
    const { r: Z3, s: st } = D3, W3 = B4(w5), J4 = c9(st), Be4 = s8(W3 * J4), zt3 = s8(Z3 * J4), vt2 = a5.BASE.multiplyAndAddUnsafe(z5, Be4, zt3)?.toAffine();
    return vt2 ? s8(vt2.x) === Z3 : false;
  }
  return { CURVE: e10, getPublicKey: m4, getSharedSecret: N12, sign: _4, verify: j3, ProjectivePoint: a5, Signature: d6, utils: v7 };
}
function Nc(t6) {
  return { hash: t6, hmac: (e10, ...n11) => ye2(t6, e10, Vi(...n11)), randomBytes: Lt2 };
}
function Uc(t6, e10) {
  const n11 = (r6) => Ic({ ...t6, ...Nc(r6) });
  return { ...n11(e10), create: n11 };
}
var to2 = Kr2(BigInt("0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff"));
var Tc = to2.create(BigInt("-3"));
var Rc = BigInt("0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b");
var _c = Uc({ a: Tc, b: Rc, Fp: to2, n: BigInt("0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551"), Gx: BigInt("0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296"), Gy: BigInt("0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5"), h: BigInt(1), lowS: false }, Qt2);
var ln = "base10";
var G2 = "base16";
var qt2 = "base64pad";
var xe2 = "base64url";
var Kt2 = "utf8";
var dn = 0;
var Ft2 = 1;
var re = 2;
var $c = 0;
var eo2 = 1;
var oe = 12;
var hn = 32;
function Lc() {
  const t6 = fn.utils.randomPrivateKey(), e10 = fn.getPublicKey(t6);
  return { privateKey: toString2(t6, G2), publicKey: toString2(e10, G2) };
}
function jc() {
  const t6 = Lt2(hn);
  return toString2(t6, G2);
}
function Cc(t6, e10) {
  const n11 = fn.getSharedSecret(fromString2(t6, G2), fromString2(e10, G2)), r6 = Vs(Qt2, n11, void 0, void 0, hn);
  return toString2(r6, G2);
}
function Pc(t6) {
  const e10 = Qt2(fromString2(t6, G2));
  return toString2(e10, G2);
}
function kc(t6) {
  const e10 = Qt2(fromString2(t6, Kt2));
  return toString2(e10, G2);
}
function pn(t6) {
  return fromString2(`${t6}`, ln);
}
function Bt2(t6) {
  return Number(toString2(t6, ln));
}
function no2(t6) {
  return t6.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function ro2(t6) {
  const e10 = t6.replace(/-/g, "+").replace(/_/g, "/"), n11 = (4 - e10.length % 4) % 4;
  return e10 + "=".repeat(n11);
}
function Vc(t6) {
  const e10 = pn(typeof t6.type < "u" ? t6.type : dn);
  if (Bt2(e10) === Ft2 && typeof t6.senderPublicKey > "u") throw new Error("Missing sender public key for type 1 envelope");
  const n11 = typeof t6.senderPublicKey < "u" ? fromString2(t6.senderPublicKey, G2) : void 0, r6 = typeof t6.iv < "u" ? fromString2(t6.iv, G2) : Lt2(oe), o10 = fromString2(t6.symKey, G2), i8 = $r2(o10, r6).encrypt(fromString2(t6.message, Kt2)), s8 = gn2({ type: e10, sealed: i8, iv: r6, senderPublicKey: n11 });
  return t6.encoding === xe2 ? no2(s8) : s8;
}
function Mc(t6) {
  const e10 = fromString2(t6.symKey, G2), { sealed: n11, iv: r6 } = Se2({ encoded: t6.encoded, encoding: t6.encoding }), o10 = $r2(e10, r6).decrypt(n11);
  if (o10 === null) throw new Error("Failed to decrypt");
  return toString2(o10, Kt2);
}
function Dc(t6, e10) {
  const n11 = pn(re), r6 = Lt2(oe), o10 = fromString2(t6, Kt2), i8 = gn2({ type: n11, sealed: o10, iv: r6 });
  return e10 === xe2 ? no2(i8) : i8;
}
function Hc(t6, e10) {
  const { sealed: n11 } = Se2({ encoded: t6, encoding: e10 });
  return toString2(n11, Kt2);
}
function gn2(t6) {
  if (Bt2(t6.type) === re) return toString2(concat([t6.type, t6.sealed]), qt2);
  if (Bt2(t6.type) === Ft2) {
    if (typeof t6.senderPublicKey > "u") throw new Error("Missing sender public key for type 1 envelope");
    return toString2(concat([t6.type, t6.senderPublicKey, t6.iv, t6.sealed]), qt2);
  }
  return toString2(concat([t6.type, t6.iv, t6.sealed]), qt2);
}
function Se2(t6) {
  const e10 = (t6.encoding || qt2) === xe2 ? ro2(t6.encoded) : t6.encoded, n11 = fromString2(e10, qt2), r6 = n11.slice($c, eo2), o10 = eo2;
  if (Bt2(r6) === Ft2) {
    const a5 = o10 + hn, u4 = a5 + oe, l12 = n11.slice(o10, a5), f6 = n11.slice(a5, u4), h8 = n11.slice(u4);
    return { type: r6, sealed: h8, iv: f6, senderPublicKey: l12 };
  }
  if (Bt2(r6) === re) {
    const a5 = n11.slice(o10), u4 = Lt2(oe);
    return { type: r6, sealed: a5, iv: u4 };
  }
  const i8 = o10 + oe, s8 = n11.slice(o10, i8), c9 = n11.slice(i8);
  return { type: r6, sealed: c9, iv: s8 };
}
function qc(t6, e10) {
  const n11 = Se2({ encoded: t6, encoding: e10?.encoding });
  return oo2({ type: Bt2(n11.type), senderPublicKey: typeof n11.senderPublicKey < "u" ? toString2(n11.senderPublicKey, G2) : void 0, receiverPublicKey: e10?.receiverPublicKey });
}
function oo2(t6) {
  const e10 = t6?.type || dn;
  if (e10 === Ft2) {
    if (typeof t6?.senderPublicKey > "u") throw new Error("missing sender public key");
    if (typeof t6?.receiverPublicKey > "u") throw new Error("missing receiver public key");
  }
  return { type: e10, senderPublicKey: t6?.senderPublicKey, receiverPublicKey: t6?.receiverPublicKey };
}
function Kc(t6) {
  return t6.type === Ft2 && typeof t6.senderPublicKey == "string" && typeof t6.receiverPublicKey == "string";
}
function Fc(t6) {
  return t6.type === re;
}
function io2(t6) {
  const e10 = Buffer.from(t6.x, "base64"), n11 = Buffer.from(t6.y, "base64");
  return concat([new Uint8Array([4]), e10, n11]);
}
function zc(t6, e10) {
  const [n11, r6, o10] = t6.split("."), i8 = Buffer.from(ro2(o10), "base64");
  if (i8.length !== 64) throw new Error("Invalid signature length");
  const s8 = i8.slice(0, 32), c9 = i8.slice(32, 64), a5 = `${n11}.${r6}`, u4 = Qt2(a5), l12 = io2(e10);
  if (!_c.verify(concat([s8, c9]), u4, l12)) throw new Error("Invalid signature");
  return sn(t6).payload;
}
var so2 = "irn";
function Zc(t6) {
  return t6?.relay || { protocol: so2 };
}
function Yc(t6) {
  const e10 = C2[t6];
  if (typeof e10 > "u") throw new Error(`Relay Protocol not supported: ${t6}`);
  return e10;
}
function co2(t6, e10 = "-") {
  const n11 = {}, r6 = "relay" + e10;
  return Object.keys(t6).forEach((o10) => {
    if (o10.startsWith(r6)) {
      const i8 = o10.replace(r6, ""), s8 = t6[o10];
      n11[i8] = s8;
    }
  }), n11;
}
function Gc(t6) {
  if (!t6.includes("wc:")) {
    const u4 = je2(t6);
    u4 != null && u4.includes("wc:") && (t6 = u4);
  }
  t6 = t6.includes("wc://") ? t6.replace("wc://", "") : t6, t6 = t6.includes("wc:") ? t6.replace("wc:", "") : t6;
  const e10 = t6.indexOf(":"), n11 = t6.indexOf("?") !== -1 ? t6.indexOf("?") : void 0, r6 = t6.substring(0, e10), o10 = t6.substring(e10 + 1, n11).split("@"), i8 = typeof n11 < "u" ? t6.substring(n11) : "", s8 = new URLSearchParams(i8), c9 = {};
  s8.forEach((u4, l12) => {
    c9[l12] = u4;
  });
  const a5 = typeof c9.methods == "string" ? c9.methods.split(",") : void 0;
  return { protocol: r6, topic: ao2(o10[0]), version: parseInt(o10[1], 10), symKey: c9.symKey, relay: co2(c9), methods: a5, expiryTimestamp: c9.expiryTimestamp ? parseInt(c9.expiryTimestamp, 10) : void 0 };
}
function ao2(t6) {
  return t6.startsWith("//") ? t6.substring(2) : t6;
}
function uo2(t6, e10 = "-") {
  const n11 = "relay", r6 = {};
  return Object.keys(t6).forEach((o10) => {
    const i8 = o10, s8 = n11 + e10 + i8;
    t6[i8] && (r6[s8] = t6[i8]);
  }), r6;
}
function Wc(t6) {
  const e10 = new URLSearchParams(), n11 = uo2(t6.relay);
  Object.keys(n11).sort().forEach((o10) => {
    e10.set(o10, n11[o10]);
  }), e10.set("symKey", t6.symKey), t6.expiryTimestamp && e10.set("expiryTimestamp", t6.expiryTimestamp.toString()), t6.methods && e10.set("methods", t6.methods.join(","));
  const r6 = e10.toString();
  return `${t6.protocol}:${t6.topic}@${t6.version}?${r6}`;
}
function Xc(t6, e10, n11) {
  return `${t6}?wc_ev=${n11}&topic=${e10}`;
}
var Jc = Object.defineProperty;
var Qc = Object.defineProperties;
var ta = Object.getOwnPropertyDescriptors;
var fo2 = Object.getOwnPropertySymbols;
var ea = Object.prototype.hasOwnProperty;
var na = Object.prototype.propertyIsEnumerable;
var lo2 = (t6, e10, n11) => e10 in t6 ? Jc(t6, e10, { enumerable: true, configurable: true, writable: true, value: n11 }) : t6[e10] = n11;
var ra = (t6, e10) => {
  for (var n11 in e10 || (e10 = {})) ea.call(e10, n11) && lo2(t6, n11, e10[n11]);
  if (fo2) for (var n11 of fo2(e10)) na.call(e10, n11) && lo2(t6, n11, e10[n11]);
  return t6;
};
var oa = (t6, e10) => Qc(t6, ta(e10));
function It2(t6) {
  const e10 = [];
  return t6.forEach((n11) => {
    const [r6, o10] = n11.split(":");
    e10.push(`${r6}:${o10}`);
  }), e10;
}
function ho2(t6) {
  const e10 = [];
  return Object.values(t6).forEach((n11) => {
    e10.push(...It2(n11.accounts));
  }), e10;
}
function po2(t6, e10) {
  const n11 = [];
  return Object.values(t6).forEach((r6) => {
    It2(r6.accounts).includes(e10) && n11.push(...r6.methods);
  }), n11;
}
function go2(t6, e10) {
  const n11 = [];
  return Object.values(t6).forEach((r6) => {
    It2(r6.accounts).includes(e10) && n11.push(...r6.events);
  }), n11;
}
function yn2(t6) {
  return t6.includes(":");
}
function yo2(t6) {
  return yn2(t6) ? t6.split(":")[0] : t6;
}
function ie(t6) {
  var e10, n11, r6;
  const o10 = {};
  if (!Oe2(t6)) return o10;
  for (const [i8, s8] of Object.entries(t6)) {
    const c9 = yn2(i8) ? [i8] : s8.chains, a5 = s8.methods || [], u4 = s8.events || [], l12 = yo2(i8);
    o10[l12] = oa(ra({}, o10[l12]), { chains: ot(c9, (e10 = o10[l12]) == null ? void 0 : e10.chains), methods: ot(a5, (n11 = o10[l12]) == null ? void 0 : n11.methods), events: ot(u4, (r6 = o10[l12]) == null ? void 0 : r6.events) });
  }
  return o10;
}
function mo2(t6) {
  const e10 = {};
  return t6?.forEach((n11) => {
    var r6;
    const [o10, i8] = n11.split(":");
    e10[o10] || (e10[o10] = { accounts: [], chains: [], events: [], methods: [] }), e10[o10].accounts.push(n11), (r6 = e10[o10].chains) == null || r6.push(`${o10}:${i8}`);
  }), e10;
}
function ca(t6, e10) {
  e10 = e10.map((r6) => r6.replace("did:pkh:", ""));
  const n11 = mo2(e10);
  for (const [r6, o10] of Object.entries(n11)) o10.methods ? o10.methods = ot(o10.methods, t6) : o10.methods = t6, o10.events = ["chainChanged", "accountsChanged"];
  return n11;
}
function aa(t6, e10) {
  var n11, r6, o10, i8, s8, c9;
  const a5 = ie(t6), u4 = ie(e10), l12 = {}, f6 = Object.keys(a5).concat(Object.keys(u4));
  for (const h8 of f6) l12[h8] = { chains: ot((n11 = a5[h8]) == null ? void 0 : n11.chains, (r6 = u4[h8]) == null ? void 0 : r6.chains), methods: ot((o10 = a5[h8]) == null ? void 0 : o10.methods, (i8 = u4[h8]) == null ? void 0 : i8.methods), events: ot((s8 = a5[h8]) == null ? void 0 : s8.events, (c9 = u4[h8]) == null ? void 0 : c9.events) };
  return l12;
}
var wo2 = { INVALID_METHOD: { message: "Invalid method.", code: 1001 }, INVALID_EVENT: { message: "Invalid event.", code: 1002 }, INVALID_UPDATE_REQUEST: { message: "Invalid update request.", code: 1003 }, INVALID_EXTEND_REQUEST: { message: "Invalid extend request.", code: 1004 }, INVALID_SESSION_SETTLE_REQUEST: { message: "Invalid session settle request.", code: 1005 }, UNAUTHORIZED_METHOD: { message: "Unauthorized method.", code: 3001 }, UNAUTHORIZED_EVENT: { message: "Unauthorized event.", code: 3002 }, UNAUTHORIZED_UPDATE_REQUEST: { message: "Unauthorized update request.", code: 3003 }, UNAUTHORIZED_EXTEND_REQUEST: { message: "Unauthorized extend request.", code: 3004 }, USER_REJECTED: { message: "User rejected.", code: 5e3 }, USER_REJECTED_CHAINS: { message: "User rejected chains.", code: 5001 }, USER_REJECTED_METHODS: { message: "User rejected methods.", code: 5002 }, USER_REJECTED_EVENTS: { message: "User rejected events.", code: 5003 }, UNSUPPORTED_CHAINS: { message: "Unsupported chains.", code: 5100 }, UNSUPPORTED_METHODS: { message: "Unsupported methods.", code: 5101 }, UNSUPPORTED_EVENTS: { message: "Unsupported events.", code: 5102 }, UNSUPPORTED_ACCOUNTS: { message: "Unsupported accounts.", code: 5103 }, UNSUPPORTED_NAMESPACE_KEY: { message: "Unsupported namespace key.", code: 5104 }, USER_DISCONNECTED: { message: "User disconnected.", code: 6e3 }, SESSION_SETTLEMENT_FAILED: { message: "Session settlement failed.", code: 7e3 }, WC_METHOD_UNSUPPORTED: { message: "Unsupported wc_ method.", code: 10001 } };
var bo2 = { NOT_INITIALIZED: { message: "Not initialized.", code: 1 }, NO_MATCHING_KEY: { message: "No matching key.", code: 2 }, RESTORE_WILL_OVERRIDE: { message: "Restore will override.", code: 3 }, RESUBSCRIBED: { message: "Resubscribed.", code: 4 }, MISSING_OR_INVALID: { message: "Missing or invalid.", code: 5 }, EXPIRED: { message: "Expired.", code: 6 }, UNKNOWN_TYPE: { message: "Unknown type.", code: 7 }, MISMATCHED_TOPIC: { message: "Mismatched topic.", code: 8 }, NON_CONFORMING_NAMESPACES: { message: "Non conforming namespaces.", code: 9 } };
function ht2(t6, e10) {
  const { message: n11, code: r6 } = bo2[t6];
  return { message: e10 ? `${n11} ${e10}` : n11, code: r6 };
}
function Nt2(t6, e10) {
  const { message: n11, code: r6 } = wo2[t6];
  return { message: e10 ? `${n11} ${e10}` : n11, code: r6 };
}
function se(t6, e10) {
  return Array.isArray(t6) ? typeof e10 < "u" && t6.length ? t6.every(e10) : true : false;
}
function Oe2(t6) {
  return Object.getPrototypeOf(t6) === Object.prototype && Object.keys(t6).length;
}
function Et2(t6) {
  return typeof t6 > "u";
}
function nt2(t6, e10) {
  return e10 && Et2(t6) ? true : typeof t6 == "string" && !!t6.trim().length;
}
function Ae2(t6, e10) {
  return e10 && Et2(t6) ? true : typeof t6 == "number" && !isNaN(t6);
}
function ua(t6, e10) {
  const { requiredNamespaces: n11 } = e10, r6 = Object.keys(t6.namespaces), o10 = Object.keys(n11);
  let i8 = true;
  return gt2(o10, r6) ? (r6.forEach((s8) => {
    const { accounts: c9, methods: a5, events: u4 } = t6.namespaces[s8], l12 = It2(c9), f6 = n11[s8];
    (!gt2(ue(s8, f6), l12) || !gt2(f6.methods, a5) || !gt2(f6.events, u4)) && (i8 = false);
  }), i8) : false;
}
function ce(t6) {
  return nt2(t6, false) && t6.includes(":") ? t6.split(":").length === 2 : false;
}
function Eo2(t6) {
  if (nt2(t6, false) && t6.includes(":")) {
    const e10 = t6.split(":");
    if (e10.length === 3) {
      const n11 = e10[0] + ":" + e10[1];
      return !!e10[2] && ce(n11);
    }
  }
  return false;
}
function fa(t6) {
  function e10(n11) {
    try {
      return typeof new URL(n11) < "u";
    } catch {
      return false;
    }
  }
  try {
    if (nt2(t6, false)) {
      if (e10(t6)) return true;
      const n11 = je2(t6);
      return e10(n11);
    }
  } catch {
  }
  return false;
}
function la(t6) {
  var e10;
  return (e10 = t6?.proposer) == null ? void 0 : e10.publicKey;
}
function da(t6) {
  return t6?.topic;
}
function ha(t6, e10) {
  let n11 = null;
  return nt2(t6?.publicKey, false) || (n11 = ht2("MISSING_OR_INVALID", `${e10} controller public key should be a string`)), n11;
}
function mn2(t6) {
  let e10 = true;
  return se(t6) ? t6.length && (e10 = t6.every((n11) => nt2(n11, false))) : e10 = false, e10;
}
function vo2(t6, e10, n11) {
  let r6 = null;
  return se(e10) && e10.length ? e10.forEach((o10) => {
    r6 || ce(o10) || (r6 = Nt2("UNSUPPORTED_CHAINS", `${n11}, chain ${o10} should be a string and conform to "namespace:chainId" format`));
  }) : ce(t6) || (r6 = Nt2("UNSUPPORTED_CHAINS", `${n11}, chains must be defined as "namespace:chainId" e.g. "eip155:1": {...} in the namespace key OR as an array of CAIP-2 chainIds e.g. eip155: { chains: ["eip155:1", "eip155:5"] }`)), r6;
}
function xo2(t6, e10, n11) {
  let r6 = null;
  return Object.entries(t6).forEach(([o10, i8]) => {
    if (r6) return;
    const s8 = vo2(o10, ue(o10, i8), `${e10} ${n11}`);
    s8 && (r6 = s8);
  }), r6;
}
function So2(t6, e10) {
  let n11 = null;
  return se(t6) ? t6.forEach((r6) => {
    n11 || Eo2(r6) || (n11 = Nt2("UNSUPPORTED_ACCOUNTS", `${e10}, account ${r6} should be a string and conform to "namespace:chainId:address" format`));
  }) : n11 = Nt2("UNSUPPORTED_ACCOUNTS", `${e10}, accounts should be an array of strings conforming to "namespace:chainId:address" format`), n11;
}
function Oo2(t6, e10) {
  let n11 = null;
  return Object.values(t6).forEach((r6) => {
    if (n11) return;
    const o10 = So2(r6?.accounts, `${e10} namespace`);
    o10 && (n11 = o10);
  }), n11;
}
function Ao2(t6, e10) {
  let n11 = null;
  return mn2(t6?.methods) ? mn2(t6?.events) || (n11 = Nt2("UNSUPPORTED_EVENTS", `${e10}, events should be an array of strings or empty array for no events`)) : n11 = Nt2("UNSUPPORTED_METHODS", `${e10}, methods should be an array of strings or empty array for no methods`), n11;
}
function wn(t6, e10) {
  let n11 = null;
  return Object.values(t6).forEach((r6) => {
    if (n11) return;
    const o10 = Ao2(r6, `${e10}, namespace`);
    o10 && (n11 = o10);
  }), n11;
}
function pa(t6, e10, n11) {
  let r6 = null;
  if (t6 && Oe2(t6)) {
    const o10 = wn(t6, e10);
    o10 && (r6 = o10);
    const i8 = xo2(t6, e10, n11);
    i8 && (r6 = i8);
  } else r6 = ht2("MISSING_OR_INVALID", `${e10}, ${n11} should be an object with data`);
  return r6;
}
function Bo2(t6, e10) {
  let n11 = null;
  if (t6 && Oe2(t6)) {
    const r6 = wn(t6, e10);
    r6 && (n11 = r6);
    const o10 = Oo2(t6, e10);
    o10 && (n11 = o10);
  } else n11 = ht2("MISSING_OR_INVALID", `${e10}, namespaces should be an object with data`);
  return n11;
}
function Io2(t6) {
  return nt2(t6.protocol, true);
}
function ga(t6, e10) {
  let n11 = false;
  return e10 && !t6 ? n11 = true : t6 && se(t6) && t6.length && t6.forEach((r6) => {
    n11 = Io2(r6);
  }), n11;
}
function ya(t6) {
  return typeof t6 == "number";
}
function ma(t6) {
  return typeof t6 < "u" && typeof t6 !== null;
}
function wa(t6) {
  return !(!t6 || typeof t6 != "object" || !t6.code || !Ae2(t6.code, false) || !t6.message || !nt2(t6.message, false));
}
function ba(t6) {
  return !(Et2(t6) || !nt2(t6.method, false));
}
function Ea(t6) {
  return !(Et2(t6) || Et2(t6.result) && Et2(t6.error) || !Ae2(t6.id, false) || !nt2(t6.jsonrpc, false));
}
function va(t6) {
  return !(Et2(t6) || !nt2(t6.name, false));
}
function xa(t6, e10) {
  return !(!ce(e10) || !ho2(t6).includes(e10));
}
function Sa(t6, e10, n11) {
  return nt2(n11, false) ? po2(t6, e10).includes(n11) : false;
}
function Oa(t6, e10, n11) {
  return nt2(n11, false) ? go2(t6, e10).includes(n11) : false;
}
function No2(t6, e10, n11) {
  let r6 = null;
  const o10 = Aa(t6), i8 = Ba(e10), s8 = Object.keys(o10), c9 = Object.keys(i8), a5 = Uo2(Object.keys(t6)), u4 = Uo2(Object.keys(e10)), l12 = a5.filter((f6) => !u4.includes(f6));
  return l12.length && (r6 = ht2("NON_CONFORMING_NAMESPACES", `${n11} namespaces keys don't satisfy requiredNamespaces.
      Required: ${l12.toString()}
      Received: ${Object.keys(e10).toString()}`)), gt2(s8, c9) || (r6 = ht2("NON_CONFORMING_NAMESPACES", `${n11} namespaces chains don't satisfy required namespaces.
      Required: ${s8.toString()}
      Approved: ${c9.toString()}`)), Object.keys(e10).forEach((f6) => {
    if (!f6.includes(":") || r6) return;
    const h8 = It2(e10[f6].accounts);
    h8.includes(f6) || (r6 = ht2("NON_CONFORMING_NAMESPACES", `${n11} namespaces accounts don't satisfy namespace accounts for ${f6}
        Required: ${f6}
        Approved: ${h8.toString()}`));
  }), s8.forEach((f6) => {
    r6 || (gt2(o10[f6].methods, i8[f6].methods) ? gt2(o10[f6].events, i8[f6].events) || (r6 = ht2("NON_CONFORMING_NAMESPACES", `${n11} namespaces events don't satisfy namespace events for ${f6}`)) : r6 = ht2("NON_CONFORMING_NAMESPACES", `${n11} namespaces methods don't satisfy namespace methods for ${f6}`));
  }), r6;
}
function Aa(t6) {
  const e10 = {};
  return Object.keys(t6).forEach((n11) => {
    var r6;
    n11.includes(":") ? e10[n11] = t6[n11] : (r6 = t6[n11].chains) == null || r6.forEach((o10) => {
      e10[o10] = { methods: t6[n11].methods, events: t6[n11].events };
    });
  }), e10;
}
function Uo2(t6) {
  return [...new Set(t6.map((e10) => e10.includes(":") ? e10.split(":")[0] : e10))];
}
function Ba(t6) {
  const e10 = {};
  return Object.keys(t6).forEach((n11) => {
    if (n11.includes(":")) e10[n11] = t6[n11];
    else {
      const r6 = It2(t6[n11].accounts);
      r6?.forEach((o10) => {
        e10[o10] = { accounts: t6[n11].accounts.filter((i8) => i8.includes(`${o10}:`)), methods: t6[n11].methods, events: t6[n11].events };
      });
    }
  }), e10;
}
function Ia(t6, e10) {
  return Ae2(t6, false) && t6 <= e10.max && t6 >= e10.min;
}
function Na() {
  const t6 = xt2();
  return new Promise((e10) => {
    switch (t6) {
      case Y.browser:
        e10(To2());
        break;
      case Y.reactNative:
        e10(Ro2());
        break;
      case Y.node:
        e10(_o2());
        break;
      default:
        e10(true);
    }
  });
}
function To2() {
  return Tt2() && navigator?.onLine;
}
async function Ro2() {
  if (pt() && typeof global < "u" && global != null && global.NetInfo) {
    const t6 = await (global == null ? void 0 : global.NetInfo.fetch());
    return t6?.isConnected;
  }
  return true;
}
function _o2() {
  return true;
}
function Ua(t6) {
  switch (xt2()) {
    case Y.browser:
      $o2(t6);
      break;
    case Y.reactNative:
      Lo2(t6);
      break;
    case Y.node:
      break;
  }
}
function $o2(t6) {
  !pt() && Tt2() && (window.addEventListener("online", () => t6(true)), window.addEventListener("offline", () => t6(false)));
}
function Lo2(t6) {
  pt() && typeof global < "u" && global != null && global.NetInfo && global?.NetInfo.addEventListener((e10) => t6(e10?.isConnected));
}
function Ta() {
  var t6;
  return Tt2() && (0, import_window_getters.getDocument)() ? ((t6 = (0, import_window_getters.getDocument)()) == null ? void 0 : t6.visibilityState) === "visible" : true;
}
var bn2 = {};
var Ra = class {
  static get(e10) {
    return bn2[e10];
  }
  static set(e10, n11) {
    bn2[e10] = n11;
  }
  static delete(e10) {
    delete bn2[e10];
  }
};

// node_modules/@walletconnect/jsonrpc-provider/dist/index.es.js
var import_events5 = __toESM(require_events());

// node_modules/@walletconnect/jsonrpc-utils/dist/esm/index.js
var esm_exports = {};
__export(esm_exports, {
  DEFAULT_ERROR: () => DEFAULT_ERROR,
  IBaseJsonRpcProvider: () => n4,
  IEvents: () => e,
  IJsonRpcConnection: () => o2,
  IJsonRpcProvider: () => r2,
  INTERNAL_ERROR: () => INTERNAL_ERROR,
  INVALID_PARAMS: () => INVALID_PARAMS,
  INVALID_REQUEST: () => INVALID_REQUEST,
  METHOD_NOT_FOUND: () => METHOD_NOT_FOUND,
  PARSE_ERROR: () => PARSE_ERROR,
  RESERVED_ERROR_CODES: () => RESERVED_ERROR_CODES,
  SERVER_ERROR: () => SERVER_ERROR,
  SERVER_ERROR_CODE_RANGE: () => SERVER_ERROR_CODE_RANGE,
  STANDARD_ERROR_MAP: () => STANDARD_ERROR_MAP,
  formatErrorMessage: () => formatErrorMessage,
  formatJsonRpcError: () => formatJsonRpcError,
  formatJsonRpcRequest: () => formatJsonRpcRequest,
  formatJsonRpcResult: () => formatJsonRpcResult,
  getBigIntRpcId: () => getBigIntRpcId,
  getError: () => getError,
  getErrorByCode: () => getErrorByCode,
  isHttpUrl: () => isHttpUrl,
  isJsonRpcError: () => isJsonRpcError,
  isJsonRpcPayload: () => isJsonRpcPayload,
  isJsonRpcRequest: () => isJsonRpcRequest,
  isJsonRpcResponse: () => isJsonRpcResponse,
  isJsonRpcResult: () => isJsonRpcResult,
  isJsonRpcValidationInvalid: () => isJsonRpcValidationInvalid,
  isLocalhostUrl: () => isLocalhostUrl,
  isNodeJs: () => isNodeJs,
  isReservedErrorCode: () => isReservedErrorCode,
  isServerErrorCode: () => isServerErrorCode,
  isValidDefaultRoute: () => isValidDefaultRoute,
  isValidErrorCode: () => isValidErrorCode,
  isValidLeadingWildcardRoute: () => isValidLeadingWildcardRoute,
  isValidRoute: () => isValidRoute,
  isValidTrailingWildcardRoute: () => isValidTrailingWildcardRoute,
  isValidWildcardRoute: () => isValidWildcardRoute,
  isWsUrl: () => isWsUrl,
  parseConnectionError: () => parseConnectionError,
  payloadId: () => payloadId,
  validateJsonRpcError: () => validateJsonRpcError
});

// node_modules/@walletconnect/jsonrpc-utils/dist/esm/constants.js
var PARSE_ERROR = "PARSE_ERROR";
var INVALID_REQUEST = "INVALID_REQUEST";
var METHOD_NOT_FOUND = "METHOD_NOT_FOUND";
var INVALID_PARAMS = "INVALID_PARAMS";
var INTERNAL_ERROR = "INTERNAL_ERROR";
var SERVER_ERROR = "SERVER_ERROR";
var RESERVED_ERROR_CODES = [-32700, -32600, -32601, -32602, -32603];
var SERVER_ERROR_CODE_RANGE = [-32e3, -32099];
var STANDARD_ERROR_MAP = {
  [PARSE_ERROR]: { code: -32700, message: "Parse error" },
  [INVALID_REQUEST]: { code: -32600, message: "Invalid Request" },
  [METHOD_NOT_FOUND]: { code: -32601, message: "Method not found" },
  [INVALID_PARAMS]: { code: -32602, message: "Invalid params" },
  [INTERNAL_ERROR]: { code: -32603, message: "Internal error" },
  [SERVER_ERROR]: { code: -32e3, message: "Server error" }
};
var DEFAULT_ERROR = SERVER_ERROR;

// node_modules/@walletconnect/jsonrpc-utils/dist/esm/error.js
function isServerErrorCode(code2) {
  return code2 <= SERVER_ERROR_CODE_RANGE[0] && code2 >= SERVER_ERROR_CODE_RANGE[1];
}
function isReservedErrorCode(code2) {
  return RESERVED_ERROR_CODES.includes(code2);
}
function isValidErrorCode(code2) {
  return typeof code2 === "number";
}
function getError(type) {
  if (!Object.keys(STANDARD_ERROR_MAP).includes(type)) {
    return STANDARD_ERROR_MAP[DEFAULT_ERROR];
  }
  return STANDARD_ERROR_MAP[type];
}
function getErrorByCode(code2) {
  const match = Object.values(STANDARD_ERROR_MAP).find((e10) => e10.code === code2);
  if (!match) {
    return STANDARD_ERROR_MAP[DEFAULT_ERROR];
  }
  return match;
}
function validateJsonRpcError(response) {
  if (typeof response.error.code === "undefined") {
    return { valid: false, error: "Missing code for JSON-RPC error" };
  }
  if (typeof response.error.message === "undefined") {
    return { valid: false, error: "Missing message for JSON-RPC error" };
  }
  if (!isValidErrorCode(response.error.code)) {
    return {
      valid: false,
      error: `Invalid error code type for JSON-RPC: ${response.error.code}`
    };
  }
  if (isReservedErrorCode(response.error.code)) {
    const error = getErrorByCode(response.error.code);
    if (error.message !== STANDARD_ERROR_MAP[DEFAULT_ERROR].message && response.error.message === error.message) {
      return {
        valid: false,
        error: `Invalid error code message for JSON-RPC: ${response.error.code}`
      };
    }
  }
  return { valid: true };
}
function parseConnectionError(e10, url, type) {
  return e10.message.includes("getaddrinfo ENOTFOUND") || e10.message.includes("connect ECONNREFUSED") ? new Error(`Unavailable ${type} RPC url at ${url}`) : e10;
}

// node_modules/@walletconnect/jsonrpc-utils/dist/esm/env.js
var env_exports = {};
__export(env_exports, {
  isNodeJs: () => isNodeJs
});
var import_environment = __toESM(require_cjs4());
__reExport(env_exports, __toESM(require_cjs4()));
var isNodeJs = import_environment.isNode;

// node_modules/@walletconnect/jsonrpc-utils/dist/esm/index.js
__reExport(esm_exports, env_exports);

// node_modules/@walletconnect/jsonrpc-utils/dist/esm/format.js
function payloadId(entropy = 3) {
  const date = Date.now() * Math.pow(10, entropy);
  const extra = Math.floor(Math.random() * Math.pow(10, entropy));
  return date + extra;
}
function getBigIntRpcId(entropy = 6) {
  return BigInt(payloadId(entropy));
}
function formatJsonRpcRequest(method, params, id) {
  return {
    id: id || payloadId(),
    jsonrpc: "2.0",
    method,
    params
  };
}
function formatJsonRpcResult(id, result) {
  return {
    id,
    jsonrpc: "2.0",
    result
  };
}
function formatJsonRpcError(id, error, data2) {
  return {
    id,
    jsonrpc: "2.0",
    error: formatErrorMessage(error, data2)
  };
}
function formatErrorMessage(error, data2) {
  if (typeof error === "undefined") {
    return getError(INTERNAL_ERROR);
  }
  if (typeof error === "string") {
    error = Object.assign(Object.assign({}, getError(SERVER_ERROR)), { message: error });
  }
  if (typeof data2 !== "undefined") {
    error.data = data2;
  }
  if (isReservedErrorCode(error.code)) {
    error = getErrorByCode(error.code);
  }
  return error;
}

// node_modules/@walletconnect/jsonrpc-utils/dist/esm/routing.js
function isValidRoute(route) {
  if (route.includes("*")) {
    return isValidWildcardRoute(route);
  }
  if (/\W/g.test(route)) {
    return false;
  }
  return true;
}
function isValidDefaultRoute(route) {
  return route === "*";
}
function isValidWildcardRoute(route) {
  if (isValidDefaultRoute(route)) {
    return true;
  }
  if (!route.includes("*")) {
    return false;
  }
  if (route.split("*").length !== 2) {
    return false;
  }
  if (route.split("*").filter((x5) => x5.trim() === "").length !== 1) {
    return false;
  }
  return true;
}
function isValidLeadingWildcardRoute(route) {
  return !isValidDefaultRoute(route) && isValidWildcardRoute(route) && !route.split("*")[0].trim();
}
function isValidTrailingWildcardRoute(route) {
  return !isValidDefaultRoute(route) && isValidWildcardRoute(route) && !route.split("*")[1].trim();
}

// node_modules/@walletconnect/jsonrpc-types/dist/index.es.js
var e = class {
};
var o2 = class extends e {
  constructor(c9) {
    super();
  }
};
var n4 = class extends e {
  constructor() {
    super();
  }
};
var r2 = class extends n4 {
  constructor(c9) {
    super();
  }
};

// node_modules/@walletconnect/jsonrpc-utils/dist/esm/url.js
var HTTP_REGEX = "^https?:";
var WS_REGEX = "^wss?:";
function getUrlProtocol(url) {
  const matches = url.match(new RegExp(/^\w+:/, "gi"));
  if (!matches || !matches.length)
    return;
  return matches[0];
}
function matchRegexProtocol(url, regex) {
  const protocol = getUrlProtocol(url);
  if (typeof protocol === "undefined")
    return false;
  return new RegExp(regex).test(protocol);
}
function isHttpUrl(url) {
  return matchRegexProtocol(url, HTTP_REGEX);
}
function isWsUrl(url) {
  return matchRegexProtocol(url, WS_REGEX);
}
function isLocalhostUrl(url) {
  return new RegExp("wss?://localhost(:d{2,5})?").test(url);
}

// node_modules/@walletconnect/jsonrpc-utils/dist/esm/validators.js
function isJsonRpcPayload(payload) {
  return typeof payload === "object" && "id" in payload && "jsonrpc" in payload && payload.jsonrpc === "2.0";
}
function isJsonRpcRequest(payload) {
  return isJsonRpcPayload(payload) && "method" in payload;
}
function isJsonRpcResponse(payload) {
  return isJsonRpcPayload(payload) && (isJsonRpcResult(payload) || isJsonRpcError(payload));
}
function isJsonRpcResult(payload) {
  return "result" in payload;
}
function isJsonRpcError(payload) {
  return "error" in payload;
}
function isJsonRpcValidationInvalid(validation) {
  return "error" in validation && validation.valid === false;
}

// node_modules/@walletconnect/jsonrpc-provider/dist/index.es.js
var o3 = class extends r2 {
  constructor(t6) {
    super(t6), this.events = new import_events5.EventEmitter(), this.hasRegisteredEventListeners = false, this.connection = this.setConnection(t6), this.connection.connected && this.registerEventListeners();
  }
  async connect(t6 = this.connection) {
    await this.open(t6);
  }
  async disconnect() {
    await this.close();
  }
  on(t6, e10) {
    this.events.on(t6, e10);
  }
  once(t6, e10) {
    this.events.once(t6, e10);
  }
  off(t6, e10) {
    this.events.off(t6, e10);
  }
  removeListener(t6, e10) {
    this.events.removeListener(t6, e10);
  }
  async request(t6, e10) {
    return this.requestStrict(formatJsonRpcRequest(t6.method, t6.params || [], t6.id || getBigIntRpcId().toString()), e10);
  }
  async requestStrict(t6, e10) {
    return new Promise(async (i8, s8) => {
      if (!this.connection.connected) try {
        await this.open();
      } catch (n11) {
        s8(n11);
      }
      this.events.on(`${t6.id}`, (n11) => {
        isJsonRpcError(n11) ? s8(n11.error) : i8(n11.result);
      });
      try {
        await this.connection.send(t6, e10);
      } catch (n11) {
        s8(n11);
      }
    });
  }
  setConnection(t6 = this.connection) {
    return t6;
  }
  onPayload(t6) {
    this.events.emit("payload", t6), isJsonRpcResponse(t6) ? this.events.emit(`${t6.id}`, t6) : this.events.emit("message", { type: t6.method, data: t6.params });
  }
  onClose(t6) {
    t6 && t6.code === 3e3 && this.events.emit("error", new Error(`WebSocket connection closed abnormally with code: ${t6.code} ${t6.reason ? `(${t6.reason})` : ""}`)), this.events.emit("disconnect");
  }
  async open(t6 = this.connection) {
    this.connection === t6 && this.connection.connected || (this.connection.connected && this.close(), typeof t6 == "string" && (await this.connection.open(t6), t6 = this.connection), this.connection = this.setConnection(t6), await this.connection.open(), this.registerEventListeners(), this.events.emit("connect"));
  }
  async close() {
    await this.connection.close();
  }
  registerEventListeners() {
    this.hasRegisteredEventListeners || (this.connection.on("payload", (t6) => this.onPayload(t6)), this.connection.on("close", (t6) => this.onClose(t6)), this.connection.on("error", (t6) => this.events.emit("error", t6)), this.connection.on("register_error", (t6) => this.onClose()), this.hasRegisteredEventListeners = true);
  }
};

// node_modules/@walletconnect/jsonrpc-ws-connection/dist/index.es.js
var import_events6 = __toESM(require_events());
var v3 = () => typeof WebSocket < "u" ? WebSocket : typeof global < "u" && typeof global.WebSocket < "u" ? global.WebSocket : typeof window < "u" && typeof window.WebSocket < "u" ? window.WebSocket : typeof self < "u" && typeof self.WebSocket < "u" ? self.WebSocket : require_browser2();
var w2 = () => typeof WebSocket < "u" || typeof global < "u" && typeof global.WebSocket < "u" || typeof window < "u" && typeof window.WebSocket < "u" || typeof self < "u" && typeof self.WebSocket < "u";
var d3 = (r6) => r6.split("?")[0];
var h4 = 10;
var b3 = v3();
var f3 = class {
  constructor(e10) {
    if (this.url = e10, this.events = new import_events6.EventEmitter(), this.registering = false, !isWsUrl(e10)) throw new Error(`Provided URL is not compatible with WebSocket connection: ${e10}`);
    this.url = e10;
  }
  get connected() {
    return typeof this.socket < "u";
  }
  get connecting() {
    return this.registering;
  }
  on(e10, t6) {
    this.events.on(e10, t6);
  }
  once(e10, t6) {
    this.events.once(e10, t6);
  }
  off(e10, t6) {
    this.events.off(e10, t6);
  }
  removeListener(e10, t6) {
    this.events.removeListener(e10, t6);
  }
  async open(e10 = this.url) {
    await this.register(e10);
  }
  async close() {
    return new Promise((e10, t6) => {
      if (typeof this.socket > "u") {
        t6(new Error("Connection already closed"));
        return;
      }
      this.socket.onclose = (n11) => {
        this.onClose(n11), e10();
      }, this.socket.close();
    });
  }
  async send(e10) {
    typeof this.socket > "u" && (this.socket = await this.register());
    try {
      this.socket.send(safeJsonStringify(e10));
    } catch (t6) {
      this.onError(e10.id, t6);
    }
  }
  register(e10 = this.url) {
    if (!isWsUrl(e10)) throw new Error(`Provided URL is not compatible with WebSocket connection: ${e10}`);
    if (this.registering) {
      const t6 = this.events.getMaxListeners();
      return (this.events.listenerCount("register_error") >= t6 || this.events.listenerCount("open") >= t6) && this.events.setMaxListeners(t6 + 1), new Promise((n11, s8) => {
        this.events.once("register_error", (o10) => {
          this.resetMaxListeners(), s8(o10);
        }), this.events.once("open", () => {
          if (this.resetMaxListeners(), typeof this.socket > "u") return s8(new Error("WebSocket connection is missing or invalid"));
          n11(this.socket);
        });
      });
    }
    return this.url = e10, this.registering = true, new Promise((t6, n11) => {
      const s8 = (0, esm_exports.isReactNative)() ? void 0 : { rejectUnauthorized: !isLocalhostUrl(e10) }, o10 = new b3(e10, [], s8);
      w2() ? o10.onerror = (i8) => {
        const a5 = i8;
        n11(this.emitError(a5.error));
      } : o10.on("error", (i8) => {
        n11(this.emitError(i8));
      }), o10.onopen = () => {
        this.onOpen(o10), t6(o10);
      };
    });
  }
  onOpen(e10) {
    e10.onmessage = (t6) => this.onPayload(t6), e10.onclose = (t6) => this.onClose(t6), this.socket = e10, this.registering = false, this.events.emit("open");
  }
  onClose(e10) {
    this.socket = void 0, this.registering = false, this.events.emit("close", e10);
  }
  onPayload(e10) {
    if (typeof e10.data > "u") return;
    const t6 = typeof e10.data == "string" ? safeJsonParse(e10.data) : e10.data;
    this.events.emit("payload", t6);
  }
  onError(e10, t6) {
    const n11 = this.parseError(t6), s8 = n11.message || n11.toString(), o10 = formatJsonRpcError(e10, s8);
    this.events.emit("payload", o10);
  }
  parseError(e10, t6 = this.url) {
    return parseConnectionError(e10, d3(t6), "WS");
  }
  resetMaxListeners() {
    this.events.getMaxListeners() > h4 && this.events.setMaxListeners(h4);
  }
  emitError(e10) {
    const t6 = this.parseError(new Error(e10?.message || `WebSocket connection failed for host: ${d3(this.url)}`));
    return this.events.emit("register_error", t6), t6;
  }
};

// node_modules/@walletconnect/core/dist/index.es.js
var import_window_getters2 = __toESM(require_cjs2());
var ze3 = "wc";
var Le2 = 2;
var he3 = "core";
var B2 = `${ze3}@2:${he3}:`;
var Et3 = { name: he3, logger: "error" };
var It3 = { database: ":memory:" };
var Tt3 = "crypto";
var ke3 = "client_ed25519_seed";
var Ct2 = import_time4.ONE_DAY;
var Pt3 = "keychain";
var St3 = "0.3";
var Ot3 = "messages";
var Rt3 = "0.3";
var je3 = import_time4.SIX_HOURS;
var At2 = "publisher";
var xt3 = "irn";
var Nt3 = "error";
var Ue2 = "wss://relay.walletconnect.org";
var $t3 = "relayer";
var C3 = { message: "relayer_message", message_ack: "relayer_message_ack", connect: "relayer_connect", disconnect: "relayer_disconnect", error: "relayer_error", connection_stalled: "relayer_connection_stalled", transport_closed: "relayer_transport_closed", publish: "relayer_publish" };
var zt2 = "_subscription";
var L2 = { payload: "payload", connect: "connect", disconnect: "disconnect", error: "error" };
var Lt3 = 0.1;
var _e3 = "2.21.1";
var Q2 = { link_mode: "link_mode", relay: "relay" };
var le3 = { inbound: "inbound", outbound: "outbound" };
var kt3 = "0.3";
var jt3 = "WALLETCONNECT_CLIENT_ID";
var Fe2 = "WALLETCONNECT_LINK_MODE_APPS";
var $ = { created: "subscription_created", deleted: "subscription_deleted", expired: "subscription_expired", disabled: "subscription_disabled", sync: "subscription_sync", resubscribed: "subscription_resubscribed" };
var Ut2 = "subscription";
var Ft3 = "0.3";
var Ys2 = import_time4.FIVE_SECONDS * 1e3;
var Mt3 = "pairing";
var Kt3 = "0.3";
var se2 = { wc_pairingDelete: { req: { ttl: import_time4.ONE_DAY, prompt: false, tag: 1e3 }, res: { ttl: import_time4.ONE_DAY, prompt: false, tag: 1001 } }, wc_pairingPing: { req: { ttl: import_time4.THIRTY_SECONDS, prompt: false, tag: 1002 }, res: { ttl: import_time4.THIRTY_SECONDS, prompt: false, tag: 1003 } }, unregistered_method: { req: { ttl: import_time4.ONE_DAY, prompt: false, tag: 0 }, res: { ttl: import_time4.ONE_DAY, prompt: false, tag: 0 } } };
var re2 = { create: "pairing_create", expire: "pairing_expire", delete: "pairing_delete", ping: "pairing_ping" };
var F2 = { created: "history_created", updated: "history_updated", deleted: "history_deleted", sync: "history_sync" };
var Bt3 = "history";
var Vt3 = "0.3";
var qt3 = "expirer";
var M3 = { created: "expirer_created", deleted: "expirer_deleted", expired: "expirer_expired", sync: "expirer_sync" };
var Gt2 = "0.3";
var Wt3 = "verify-api";
var Zs2 = "https://verify.walletconnect.com";
var Ht3 = "https://verify.walletconnect.org";
var ue2 = Ht3;
var Yt3 = `${ue2}/v3`;
var Jt3 = [Zs2, Ht3];
var Xt3 = "echo";
var Zt2 = "https://echo.walletconnect.com";
var G3 = { pairing_started: "pairing_started", pairing_uri_validation_success: "pairing_uri_validation_success", pairing_uri_not_expired: "pairing_uri_not_expired", store_new_pairing: "store_new_pairing", subscribing_pairing_topic: "subscribing_pairing_topic", subscribe_pairing_topic_success: "subscribe_pairing_topic_success", existing_pairing: "existing_pairing", pairing_not_expired: "pairing_not_expired", emit_inactive_pairing: "emit_inactive_pairing", emit_session_proposal: "emit_session_proposal", subscribing_to_pairing_topic: "subscribing_to_pairing_topic" };
var Y2 = { no_wss_connection: "no_wss_connection", no_internet_connection: "no_internet_connection", malformed_pairing_uri: "malformed_pairing_uri", active_pairing_already_exists: "active_pairing_already_exists", subscribe_pairing_topic_failure: "subscribe_pairing_topic_failure", pairing_expired: "pairing_expired", proposal_expired: "proposal_expired", proposal_listener_not_found: "proposal_listener_not_found" };
var er3 = { session_approve_started: "session_approve_started", proposal_not_expired: "proposal_not_expired", session_namespaces_validation_success: "session_namespaces_validation_success", create_session_topic: "create_session_topic", subscribing_session_topic: "subscribing_session_topic", subscribe_session_topic_success: "subscribe_session_topic_success", publishing_session_approve: "publishing_session_approve", session_approve_publish_success: "session_approve_publish_success", store_session: "store_session", publishing_session_settle: "publishing_session_settle", session_settle_publish_success: "session_settle_publish_success" };
var tr3 = { no_internet_connection: "no_internet_connection", no_wss_connection: "no_wss_connection", proposal_expired: "proposal_expired", subscribe_session_topic_failure: "subscribe_session_topic_failure", session_approve_publish_failure: "session_approve_publish_failure", session_settle_publish_failure: "session_settle_publish_failure", session_approve_namespace_validation_failure: "session_approve_namespace_validation_failure", proposal_not_found: "proposal_not_found" };
var ir3 = { authenticated_session_approve_started: "authenticated_session_approve_started", authenticated_session_not_expired: "authenticated_session_not_expired", chains_caip2_compliant: "chains_caip2_compliant", chains_evm_compliant: "chains_evm_compliant", create_authenticated_session_topic: "create_authenticated_session_topic", cacaos_verified: "cacaos_verified", store_authenticated_session: "store_authenticated_session", subscribing_authenticated_session_topic: "subscribing_authenticated_session_topic", subscribe_authenticated_session_topic_success: "subscribe_authenticated_session_topic_success", publishing_authenticated_session_approve: "publishing_authenticated_session_approve", authenticated_session_approve_publish_success: "authenticated_session_approve_publish_success" };
var sr3 = { no_internet_connection: "no_internet_connection", no_wss_connection: "no_wss_connection", missing_session_authenticate_request: "missing_session_authenticate_request", session_authenticate_request_expired: "session_authenticate_request_expired", chains_caip2_compliant_failure: "chains_caip2_compliant_failure", chains_evm_compliant_failure: "chains_evm_compliant_failure", invalid_cacao: "invalid_cacao", subscribe_authenticated_session_topic_failure: "subscribe_authenticated_session_topic_failure", authenticated_session_approve_publish_failure: "authenticated_session_approve_publish_failure", authenticated_session_pending_request_not_found: "authenticated_session_pending_request_not_found" };
var Qt3 = 0.1;
var ei2 = "event-client";
var ti = 86400;
var ii = "https://pulse.walletconnect.org/batch";
function rr3(r6, e10) {
  if (r6.length >= 255) throw new TypeError("Alphabet too long");
  for (var t6 = new Uint8Array(256), i8 = 0; i8 < t6.length; i8++) t6[i8] = 255;
  for (var s8 = 0; s8 < r6.length; s8++) {
    var n11 = r6.charAt(s8), o10 = n11.charCodeAt(0);
    if (t6[o10] !== 255) throw new TypeError(n11 + " is ambiguous");
    t6[o10] = s8;
  }
  var a5 = r6.length, c9 = r6.charAt(0), h8 = Math.log(a5) / Math.log(256), l12 = Math.log(256) / Math.log(a5);
  function d6(u4) {
    if (u4 instanceof Uint8Array || (ArrayBuffer.isView(u4) ? u4 = new Uint8Array(u4.buffer, u4.byteOffset, u4.byteLength) : Array.isArray(u4) && (u4 = Uint8Array.from(u4))), !(u4 instanceof Uint8Array)) throw new TypeError("Expected Uint8Array");
    if (u4.length === 0) return "";
    for (var b6 = 0, x5 = 0, I4 = 0, D3 = u4.length; I4 !== D3 && u4[I4] === 0; ) I4++, b6++;
    for (var j3 = (D3 - I4) * l12 + 1 >>> 0, T4 = new Uint8Array(j3); I4 !== D3; ) {
      for (var q2 = u4[I4], J4 = 0, K4 = j3 - 1; (q2 !== 0 || J4 < x5) && K4 !== -1; K4--, J4++) q2 += 256 * T4[K4] >>> 0, T4[K4] = q2 % a5 >>> 0, q2 = q2 / a5 >>> 0;
      if (q2 !== 0) throw new Error("Non-zero carry");
      x5 = J4, I4++;
    }
    for (var H4 = j3 - x5; H4 !== j3 && T4[H4] === 0; ) H4++;
    for (var me4 = c9.repeat(b6); H4 < j3; ++H4) me4 += r6.charAt(T4[H4]);
    return me4;
  }
  function g4(u4) {
    if (typeof u4 != "string") throw new TypeError("Expected String");
    if (u4.length === 0) return new Uint8Array();
    var b6 = 0;
    if (u4[b6] !== " ") {
      for (var x5 = 0, I4 = 0; u4[b6] === c9; ) x5++, b6++;
      for (var D3 = (u4.length - b6) * h8 + 1 >>> 0, j3 = new Uint8Array(D3); u4[b6]; ) {
        var T4 = t6[u4.charCodeAt(b6)];
        if (T4 === 255) return;
        for (var q2 = 0, J4 = D3 - 1; (T4 !== 0 || q2 < I4) && J4 !== -1; J4--, q2++) T4 += a5 * j3[J4] >>> 0, j3[J4] = T4 % 256 >>> 0, T4 = T4 / 256 >>> 0;
        if (T4 !== 0) throw new Error("Non-zero carry");
        I4 = q2, b6++;
      }
      if (u4[b6] !== " ") {
        for (var K4 = D3 - I4; K4 !== D3 && j3[K4] === 0; ) K4++;
        for (var H4 = new Uint8Array(x5 + (D3 - K4)), me4 = x5; K4 !== D3; ) H4[me4++] = j3[K4++];
        return H4;
      }
    }
  }
  function _4(u4) {
    var b6 = g4(u4);
    if (b6) return b6;
    throw new Error(`Non-${e10} character`);
  }
  return { encode: d6, decodeUnsafe: g4, decode: _4 };
}
var nr3 = rr3;
var or4 = nr3;
var si2 = (r6) => {
  if (r6 instanceof Uint8Array && r6.constructor.name === "Uint8Array") return r6;
  if (r6 instanceof ArrayBuffer) return new Uint8Array(r6);
  if (ArrayBuffer.isView(r6)) return new Uint8Array(r6.buffer, r6.byteOffset, r6.byteLength);
  throw new Error("Unknown type, must be binary type");
};
var ar3 = (r6) => new TextEncoder().encode(r6);
var cr3 = (r6) => new TextDecoder().decode(r6);
var hr3 = class {
  constructor(e10, t6, i8) {
    this.name = e10, this.prefix = t6, this.baseEncode = i8;
  }
  encode(e10) {
    if (e10 instanceof Uint8Array) return `${this.prefix}${this.baseEncode(e10)}`;
    throw Error("Unknown type, must be binary type");
  }
};
var lr3 = class {
  constructor(e10, t6, i8) {
    if (this.name = e10, this.prefix = t6, t6.codePointAt(0) === void 0) throw new Error("Invalid prefix character");
    this.prefixCodePoint = t6.codePointAt(0), this.baseDecode = i8;
  }
  decode(e10) {
    if (typeof e10 == "string") {
      if (e10.codePointAt(0) !== this.prefixCodePoint) throw Error(`Unable to decode multibase string ${JSON.stringify(e10)}, ${this.name} decoder only supports inputs prefixed with ${this.prefix}`);
      return this.baseDecode(e10.slice(this.prefix.length));
    } else throw Error("Can only multibase decode strings");
  }
  or(e10) {
    return ri2(this, e10);
  }
};
var ur3 = class {
  constructor(e10) {
    this.decoders = e10;
  }
  or(e10) {
    return ri2(this, e10);
  }
  decode(e10) {
    const t6 = e10[0], i8 = this.decoders[t6];
    if (i8) return i8.decode(e10);
    throw RangeError(`Unable to decode multibase string ${JSON.stringify(e10)}, only inputs prefixed with ${Object.keys(this.decoders)} are supported`);
  }
};
var ri2 = (r6, e10) => new ur3({ ...r6.decoders || { [r6.prefix]: r6 }, ...e10.decoders || { [e10.prefix]: e10 } });
var dr3 = class {
  constructor(e10, t6, i8, s8) {
    this.name = e10, this.prefix = t6, this.baseEncode = i8, this.baseDecode = s8, this.encoder = new hr3(e10, t6, i8), this.decoder = new lr3(e10, t6, s8);
  }
  encode(e10) {
    return this.encoder.encode(e10);
  }
  decode(e10) {
    return this.decoder.decode(e10);
  }
};
var Ee3 = ({ name: r6, prefix: e10, encode: t6, decode: i8 }) => new dr3(r6, e10, t6, i8);
var de3 = ({ prefix: r6, name: e10, alphabet: t6 }) => {
  const { encode: i8, decode: s8 } = or4(t6, e10);
  return Ee3({ prefix: r6, name: e10, encode: i8, decode: (n11) => si2(s8(n11)) });
};
var gr2 = (r6, e10, t6, i8) => {
  const s8 = {};
  for (let l12 = 0; l12 < e10.length; ++l12) s8[e10[l12]] = l12;
  let n11 = r6.length;
  for (; r6[n11 - 1] === "="; ) --n11;
  const o10 = new Uint8Array(n11 * t6 / 8 | 0);
  let a5 = 0, c9 = 0, h8 = 0;
  for (let l12 = 0; l12 < n11; ++l12) {
    const d6 = s8[r6[l12]];
    if (d6 === void 0) throw new SyntaxError(`Non-${i8} character`);
    c9 = c9 << t6 | d6, a5 += t6, a5 >= 8 && (a5 -= 8, o10[h8++] = 255 & c9 >> a5);
  }
  if (a5 >= t6 || 255 & c9 << 8 - a5) throw new SyntaxError("Unexpected end of data");
  return o10;
};
var pr2 = (r6, e10, t6) => {
  const i8 = e10[e10.length - 1] === "=", s8 = (1 << t6) - 1;
  let n11 = "", o10 = 0, a5 = 0;
  for (let c9 = 0; c9 < r6.length; ++c9) for (a5 = a5 << 8 | r6[c9], o10 += 8; o10 > t6; ) o10 -= t6, n11 += e10[s8 & a5 >> o10];
  if (o10 && (n11 += e10[s8 & a5 << t6 - o10]), i8) for (; n11.length * t6 & 7; ) n11 += "=";
  return n11;
};
var P3 = ({ name: r6, prefix: e10, bitsPerChar: t6, alphabet: i8 }) => Ee3({ prefix: e10, name: r6, encode(s8) {
  return pr2(s8, i8, t6);
}, decode(s8) {
  return gr2(s8, i8, t6, r6);
} });
var yr2 = Ee3({ prefix: "\0", name: "identity", encode: (r6) => cr3(r6), decode: (r6) => ar3(r6) });
var br3 = Object.freeze({ __proto__: null, identity: yr2 });
var mr3 = P3({ prefix: "0", name: "base2", alphabet: "01", bitsPerChar: 1 });
var fr3 = Object.freeze({ __proto__: null, base2: mr3 });
var Dr3 = P3({ prefix: "7", name: "base8", alphabet: "01234567", bitsPerChar: 3 });
var vr3 = Object.freeze({ __proto__: null, base8: Dr3 });
var wr3 = de3({ prefix: "9", name: "base10", alphabet: "0123456789" });
var _r3 = Object.freeze({ __proto__: null, base10: wr3 });
var Er2 = P3({ prefix: "f", name: "base16", alphabet: "0123456789abcdef", bitsPerChar: 4 });
var Ir3 = P3({ prefix: "F", name: "base16upper", alphabet: "0123456789ABCDEF", bitsPerChar: 4 });
var Tr3 = Object.freeze({ __proto__: null, base16: Er2, base16upper: Ir3 });
var Cr3 = P3({ prefix: "b", name: "base32", alphabet: "abcdefghijklmnopqrstuvwxyz234567", bitsPerChar: 5 });
var Pr3 = P3({ prefix: "B", name: "base32upper", alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567", bitsPerChar: 5 });
var Sr3 = P3({ prefix: "c", name: "base32pad", alphabet: "abcdefghijklmnopqrstuvwxyz234567=", bitsPerChar: 5 });
var Or3 = P3({ prefix: "C", name: "base32padupper", alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567=", bitsPerChar: 5 });
var Rr3 = P3({ prefix: "v", name: "base32hex", alphabet: "0123456789abcdefghijklmnopqrstuv", bitsPerChar: 5 });
var Ar3 = P3({ prefix: "V", name: "base32hexupper", alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV", bitsPerChar: 5 });
var xr2 = P3({ prefix: "t", name: "base32hexpad", alphabet: "0123456789abcdefghijklmnopqrstuv=", bitsPerChar: 5 });
var Nr3 = P3({ prefix: "T", name: "base32hexpadupper", alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUV=", bitsPerChar: 5 });
var $r3 = P3({ prefix: "h", name: "base32z", alphabet: "ybndrfg8ejkmcpqxot1uwisza345h769", bitsPerChar: 5 });
var zr3 = Object.freeze({ __proto__: null, base32: Cr3, base32upper: Pr3, base32pad: Sr3, base32padupper: Or3, base32hex: Rr3, base32hexupper: Ar3, base32hexpad: xr2, base32hexpadupper: Nr3, base32z: $r3 });
var Lr3 = de3({ prefix: "k", name: "base36", alphabet: "0123456789abcdefghijklmnopqrstuvwxyz" });
var kr3 = de3({ prefix: "K", name: "base36upper", alphabet: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ" });
var jr3 = Object.freeze({ __proto__: null, base36: Lr3, base36upper: kr3 });
var Ur3 = de3({ name: "base58btc", prefix: "z", alphabet: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz" });
var Fr3 = de3({ name: "base58flickr", prefix: "Z", alphabet: "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ" });
var Mr3 = Object.freeze({ __proto__: null, base58btc: Ur3, base58flickr: Fr3 });
var Kr3 = P3({ prefix: "m", name: "base64", alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", bitsPerChar: 6 });
var Br3 = P3({ prefix: "M", name: "base64pad", alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", bitsPerChar: 6 });
var Vr3 = P3({ prefix: "u", name: "base64url", alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", bitsPerChar: 6 });
var qr3 = P3({ prefix: "U", name: "base64urlpad", alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_=", bitsPerChar: 6 });
var Gr3 = Object.freeze({ __proto__: null, base64: Kr3, base64pad: Br3, base64url: Vr3, base64urlpad: qr3 });
var ni2 = Array.from("\u{1F680}\u{1FA90}\u2604\u{1F6F0}\u{1F30C}\u{1F311}\u{1F312}\u{1F313}\u{1F314}\u{1F315}\u{1F316}\u{1F317}\u{1F318}\u{1F30D}\u{1F30F}\u{1F30E}\u{1F409}\u2600\u{1F4BB}\u{1F5A5}\u{1F4BE}\u{1F4BF}\u{1F602}\u2764\u{1F60D}\u{1F923}\u{1F60A}\u{1F64F}\u{1F495}\u{1F62D}\u{1F618}\u{1F44D}\u{1F605}\u{1F44F}\u{1F601}\u{1F525}\u{1F970}\u{1F494}\u{1F496}\u{1F499}\u{1F622}\u{1F914}\u{1F606}\u{1F644}\u{1F4AA}\u{1F609}\u263A\u{1F44C}\u{1F917}\u{1F49C}\u{1F614}\u{1F60E}\u{1F607}\u{1F339}\u{1F926}\u{1F389}\u{1F49E}\u270C\u2728\u{1F937}\u{1F631}\u{1F60C}\u{1F338}\u{1F64C}\u{1F60B}\u{1F497}\u{1F49A}\u{1F60F}\u{1F49B}\u{1F642}\u{1F493}\u{1F929}\u{1F604}\u{1F600}\u{1F5A4}\u{1F603}\u{1F4AF}\u{1F648}\u{1F447}\u{1F3B6}\u{1F612}\u{1F92D}\u2763\u{1F61C}\u{1F48B}\u{1F440}\u{1F62A}\u{1F611}\u{1F4A5}\u{1F64B}\u{1F61E}\u{1F629}\u{1F621}\u{1F92A}\u{1F44A}\u{1F973}\u{1F625}\u{1F924}\u{1F449}\u{1F483}\u{1F633}\u270B\u{1F61A}\u{1F61D}\u{1F634}\u{1F31F}\u{1F62C}\u{1F643}\u{1F340}\u{1F337}\u{1F63B}\u{1F613}\u2B50\u2705\u{1F97A}\u{1F308}\u{1F608}\u{1F918}\u{1F4A6}\u2714\u{1F623}\u{1F3C3}\u{1F490}\u2639\u{1F38A}\u{1F498}\u{1F620}\u261D\u{1F615}\u{1F33A}\u{1F382}\u{1F33B}\u{1F610}\u{1F595}\u{1F49D}\u{1F64A}\u{1F639}\u{1F5E3}\u{1F4AB}\u{1F480}\u{1F451}\u{1F3B5}\u{1F91E}\u{1F61B}\u{1F534}\u{1F624}\u{1F33C}\u{1F62B}\u26BD\u{1F919}\u2615\u{1F3C6}\u{1F92B}\u{1F448}\u{1F62E}\u{1F646}\u{1F37B}\u{1F343}\u{1F436}\u{1F481}\u{1F632}\u{1F33F}\u{1F9E1}\u{1F381}\u26A1\u{1F31E}\u{1F388}\u274C\u270A\u{1F44B}\u{1F630}\u{1F928}\u{1F636}\u{1F91D}\u{1F6B6}\u{1F4B0}\u{1F353}\u{1F4A2}\u{1F91F}\u{1F641}\u{1F6A8}\u{1F4A8}\u{1F92C}\u2708\u{1F380}\u{1F37A}\u{1F913}\u{1F619}\u{1F49F}\u{1F331}\u{1F616}\u{1F476}\u{1F974}\u25B6\u27A1\u2753\u{1F48E}\u{1F4B8}\u2B07\u{1F628}\u{1F31A}\u{1F98B}\u{1F637}\u{1F57A}\u26A0\u{1F645}\u{1F61F}\u{1F635}\u{1F44E}\u{1F932}\u{1F920}\u{1F927}\u{1F4CC}\u{1F535}\u{1F485}\u{1F9D0}\u{1F43E}\u{1F352}\u{1F617}\u{1F911}\u{1F30A}\u{1F92F}\u{1F437}\u260E\u{1F4A7}\u{1F62F}\u{1F486}\u{1F446}\u{1F3A4}\u{1F647}\u{1F351}\u2744\u{1F334}\u{1F4A3}\u{1F438}\u{1F48C}\u{1F4CD}\u{1F940}\u{1F922}\u{1F445}\u{1F4A1}\u{1F4A9}\u{1F450}\u{1F4F8}\u{1F47B}\u{1F910}\u{1F92E}\u{1F3BC}\u{1F975}\u{1F6A9}\u{1F34E}\u{1F34A}\u{1F47C}\u{1F48D}\u{1F4E3}\u{1F942}");
var Wr3 = ni2.reduce((r6, e10, t6) => (r6[t6] = e10, r6), []);
var Hr3 = ni2.reduce((r6, e10, t6) => (r6[e10.codePointAt(0)] = t6, r6), []);
function Yr3(r6) {
  return r6.reduce((e10, t6) => (e10 += Wr3[t6], e10), "");
}
function Jr3(r6) {
  const e10 = [];
  for (const t6 of r6) {
    const i8 = Hr3[t6.codePointAt(0)];
    if (i8 === void 0) throw new Error(`Non-base256emoji character: ${t6}`);
    e10.push(i8);
  }
  return new Uint8Array(e10);
}
var Xr3 = Ee3({ prefix: "\u{1F680}", name: "base256emoji", encode: Yr3, decode: Jr3 });
var Zr3 = Object.freeze({ __proto__: null, base256emoji: Xr3 });
var Qr3 = ai;
var oi2 = 128;
var en3 = 127;
var tn2 = ~en3;
var sn3 = Math.pow(2, 31);
function ai(r6, e10, t6) {
  e10 = e10 || [], t6 = t6 || 0;
  for (var i8 = t6; r6 >= sn3; ) e10[t6++] = r6 & 255 | oi2, r6 /= 128;
  for (; r6 & tn2; ) e10[t6++] = r6 & 255 | oi2, r6 >>>= 7;
  return e10[t6] = r6 | 0, ai.bytes = t6 - i8 + 1, e10;
}
var rn3 = Me3;
var nn3 = 128;
var ci = 127;
function Me3(r6, i8) {
  var t6 = 0, i8 = i8 || 0, s8 = 0, n11 = i8, o10, a5 = r6.length;
  do {
    if (n11 >= a5) throw Me3.bytes = 0, new RangeError("Could not decode varint");
    o10 = r6[n11++], t6 += s8 < 28 ? (o10 & ci) << s8 : (o10 & ci) * Math.pow(2, s8), s8 += 7;
  } while (o10 >= nn3);
  return Me3.bytes = n11 - i8, t6;
}
var on3 = Math.pow(2, 7);
var an2 = Math.pow(2, 14);
var cn2 = Math.pow(2, 21);
var hn2 = Math.pow(2, 28);
var ln2 = Math.pow(2, 35);
var un2 = Math.pow(2, 42);
var dn2 = Math.pow(2, 49);
var gn3 = Math.pow(2, 56);
var pn2 = Math.pow(2, 63);
var yn3 = function(r6) {
  return r6 < on3 ? 1 : r6 < an2 ? 2 : r6 < cn2 ? 3 : r6 < hn2 ? 4 : r6 < ln2 ? 5 : r6 < un2 ? 6 : r6 < dn2 ? 7 : r6 < gn3 ? 8 : r6 < pn2 ? 9 : 10;
};
var bn3 = { encode: Qr3, decode: rn3, encodingLength: yn3 };
var hi = bn3;
var li2 = (r6, e10, t6 = 0) => (hi.encode(r6, e10, t6), e10);
var ui = (r6) => hi.encodingLength(r6);
var Ke3 = (r6, e10) => {
  const t6 = e10.byteLength, i8 = ui(r6), s8 = i8 + ui(t6), n11 = new Uint8Array(s8 + t6);
  return li2(r6, n11, 0), li2(t6, n11, i8), n11.set(e10, s8), new mn3(r6, t6, e10, n11);
};
var mn3 = class {
  constructor(e10, t6, i8, s8) {
    this.code = e10, this.size = t6, this.digest = i8, this.bytes = s8;
  }
};
var di = ({ name: r6, code: e10, encode: t6 }) => new fn2(r6, e10, t6);
var fn2 = class {
  constructor(e10, t6, i8) {
    this.name = e10, this.code = t6, this.encode = i8;
  }
  digest(e10) {
    if (e10 instanceof Uint8Array) {
      const t6 = this.encode(e10);
      return t6 instanceof Uint8Array ? Ke3(this.code, t6) : t6.then((i8) => Ke3(this.code, i8));
    } else throw Error("Unknown type, must be binary type");
  }
};
var gi2 = (r6) => async (e10) => new Uint8Array(await crypto.subtle.digest(r6, e10));
var Dn = di({ name: "sha2-256", code: 18, encode: gi2("SHA-256") });
var vn2 = di({ name: "sha2-512", code: 19, encode: gi2("SHA-512") });
var wn2 = Object.freeze({ __proto__: null, sha256: Dn, sha512: vn2 });
var pi = 0;
var _n3 = "identity";
var yi2 = si2;
var En3 = (r6) => Ke3(pi, yi2(r6));
var In2 = { code: pi, name: _n3, encode: yi2, digest: En3 };
var Tn3 = Object.freeze({ __proto__: null, identity: In2 });
new TextEncoder(), new TextDecoder();
var bi2 = { ...br3, ...fr3, ...vr3, ..._r3, ...Tr3, ...zr3, ...jr3, ...Mr3, ...Gr3, ...Zr3 };
({ ...wn2, ...Tn3 });
function Cn3(r6 = 0) {
  return globalThis.Buffer != null && globalThis.Buffer.allocUnsafe != null ? globalThis.Buffer.allocUnsafe(r6) : new Uint8Array(r6);
}
function mi2(r6, e10, t6, i8) {
  return { name: r6, prefix: e10, encoder: { name: r6, prefix: e10, encode: t6 }, decoder: { decode: i8 } };
}
var fi2 = mi2("utf8", "u", (r6) => "u" + new TextDecoder("utf8").decode(r6), (r6) => new TextEncoder().encode(r6.substring(1)));
var Be2 = mi2("ascii", "a", (r6) => {
  let e10 = "a";
  for (let t6 = 0; t6 < r6.length; t6++) e10 += String.fromCharCode(r6[t6]);
  return e10;
}, (r6) => {
  r6 = r6.substring(1);
  const e10 = Cn3(r6.length);
  for (let t6 = 0; t6 < r6.length; t6++) e10[t6] = r6.charCodeAt(t6);
  return e10;
});
var Pn3 = { utf8: fi2, "utf-8": fi2, hex: bi2.base16, latin1: Be2, ascii: Be2, binary: Be2, ...bi2 };
function Sn3(r6, e10 = "utf8") {
  const t6 = Pn3[e10];
  if (!t6) throw new Error(`Unsupported encoding "${e10}"`);
  return (e10 === "utf8" || e10 === "utf-8") && globalThis.Buffer != null && globalThis.Buffer.from != null ? globalThis.Buffer.from(r6, "utf8") : t6.decoder.decode(`${t6.prefix}${r6}`);
}
var On3 = Object.defineProperty;
var Rn3 = (r6, e10, t6) => e10 in r6 ? On3(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var W2 = (r6, e10, t6) => Rn3(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var Di2 = class {
  constructor(e10, t6) {
    this.core = e10, this.logger = t6, W2(this, "keychain", /* @__PURE__ */ new Map()), W2(this, "name", Pt3), W2(this, "version", St3), W2(this, "initialized", false), W2(this, "storagePrefix", B2), W2(this, "init", async () => {
      if (!this.initialized) {
        const i8 = await this.getKeyChain();
        typeof i8 < "u" && (this.keychain = i8), this.initialized = true;
      }
    }), W2(this, "has", (i8) => (this.isInitialized(), this.keychain.has(i8))), W2(this, "set", async (i8, s8) => {
      this.isInitialized(), this.keychain.set(i8, s8), await this.persist();
    }), W2(this, "get", (i8) => {
      this.isInitialized();
      const s8 = this.keychain.get(i8);
      if (typeof s8 > "u") {
        const { message: n11 } = ht2("NO_MATCHING_KEY", `${this.name}: ${i8}`);
        throw new Error(n11);
      }
      return s8;
    }), W2(this, "del", async (i8) => {
      this.isInitialized(), this.keychain.delete(i8), await this.persist();
    }), this.core = e10, this.logger = E2(t6, this.name);
  }
  get context() {
    return y2(this.logger);
  }
  get storageKey() {
    return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
  }
  async setKeyChain(e10) {
    await this.core.storage.setItem(this.storageKey, fi(e10));
  }
  async getKeyChain() {
    const e10 = await this.core.storage.getItem(this.storageKey);
    return typeof e10 < "u" ? li(e10) : void 0;
  }
  async persist() {
    await this.setKeyChain(this.keychain);
  }
  isInitialized() {
    if (!this.initialized) {
      const { message: e10 } = ht2("NOT_INITIALIZED", this.name);
      throw new Error(e10);
    }
  }
};
var An2 = Object.defineProperty;
var xn3 = (r6, e10, t6) => e10 in r6 ? An2(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var S3 = (r6, e10, t6) => xn3(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var vi2 = class {
  constructor(e10, t6, i8) {
    this.core = e10, this.logger = t6, S3(this, "name", Tt3), S3(this, "keychain"), S3(this, "randomSessionIdentifier", jc()), S3(this, "initialized", false), S3(this, "init", async () => {
      this.initialized || (await this.keychain.init(), this.initialized = true);
    }), S3(this, "hasKeys", (s8) => (this.isInitialized(), this.keychain.has(s8))), S3(this, "getClientId", async () => {
      this.isInitialized();
      const s8 = await this.getClientSeed(), n11 = Po(s8);
      return Qe(n11.publicKey);
    }), S3(this, "generateKeyPair", () => {
      this.isInitialized();
      const s8 = Lc();
      return this.setPrivateKey(s8.publicKey, s8.privateKey);
    }), S3(this, "signJWT", async (s8) => {
      this.isInitialized();
      const n11 = await this.getClientSeed(), o10 = Po(n11), a5 = this.randomSessionIdentifier, c9 = Ct2;
      return await Qo(a5, s8, c9, o10);
    }), S3(this, "generateSharedKey", (s8, n11, o10) => {
      this.isInitialized();
      const a5 = this.getPrivateKey(s8), c9 = Cc(a5, n11);
      return this.setSymKey(c9, o10);
    }), S3(this, "setSymKey", async (s8, n11) => {
      this.isInitialized();
      const o10 = n11 || Pc(s8);
      return await this.keychain.set(o10, s8), o10;
    }), S3(this, "deleteKeyPair", async (s8) => {
      this.isInitialized(), await this.keychain.del(s8);
    }), S3(this, "deleteSymKey", async (s8) => {
      this.isInitialized(), await this.keychain.del(s8);
    }), S3(this, "encode", async (s8, n11, o10) => {
      this.isInitialized();
      const a5 = oo2(o10), c9 = safeJsonStringify(n11);
      if (Fc(a5)) return Dc(c9, o10?.encoding);
      if (Kc(a5)) {
        const g4 = a5.senderPublicKey, _4 = a5.receiverPublicKey;
        s8 = await this.generateSharedKey(g4, _4);
      }
      const h8 = this.getSymKey(s8), { type: l12, senderPublicKey: d6 } = a5;
      return Vc({ type: l12, symKey: h8, message: c9, senderPublicKey: d6, encoding: o10?.encoding });
    }), S3(this, "decode", async (s8, n11, o10) => {
      this.isInitialized();
      const a5 = qc(n11, o10);
      if (Fc(a5)) {
        const c9 = Hc(n11, o10?.encoding);
        return safeJsonParse(c9);
      }
      if (Kc(a5)) {
        const c9 = a5.receiverPublicKey, h8 = a5.senderPublicKey;
        s8 = await this.generateSharedKey(c9, h8);
      }
      try {
        const c9 = this.getSymKey(s8), h8 = Mc({ symKey: c9, encoded: n11, encoding: o10?.encoding });
        return safeJsonParse(h8);
      } catch (c9) {
        this.logger.error(`Failed to decode message from topic: '${s8}', clientId: '${await this.getClientId()}'`), this.logger.error(c9);
      }
    }), S3(this, "getPayloadType", (s8, n11 = qt2) => {
      const o10 = Se2({ encoded: s8, encoding: n11 });
      return Bt2(o10.type);
    }), S3(this, "getPayloadSenderPublicKey", (s8, n11 = qt2) => {
      const o10 = Se2({ encoded: s8, encoding: n11 });
      return o10.senderPublicKey ? toString2(o10.senderPublicKey, G2) : void 0;
    }), this.core = e10, this.logger = E2(t6, this.name), this.keychain = i8 || new Di2(this.core, this.logger);
  }
  get context() {
    return y2(this.logger);
  }
  async setPrivateKey(e10, t6) {
    return await this.keychain.set(e10, t6), e10;
  }
  getPrivateKey(e10) {
    return this.keychain.get(e10);
  }
  async getClientSeed() {
    let e10 = "";
    try {
      e10 = this.keychain.get(ke3);
    } catch {
      e10 = jc(), await this.keychain.set(ke3, e10);
    }
    return Sn3(e10, "base16");
  }
  getSymKey(e10) {
    return this.keychain.get(e10);
  }
  isInitialized() {
    if (!this.initialized) {
      const { message: e10 } = ht2("NOT_INITIALIZED", this.name);
      throw new Error(e10);
    }
  }
};
var Nn2 = Object.defineProperty;
var $n3 = Object.defineProperties;
var zn3 = Object.getOwnPropertyDescriptors;
var wi2 = Object.getOwnPropertySymbols;
var Ln2 = Object.prototype.hasOwnProperty;
var kn3 = Object.prototype.propertyIsEnumerable;
var Ve3 = (r6, e10, t6) => e10 in r6 ? Nn2(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var jn3 = (r6, e10) => {
  for (var t6 in e10 || (e10 = {})) Ln2.call(e10, t6) && Ve3(r6, t6, e10[t6]);
  if (wi2) for (var t6 of wi2(e10)) kn3.call(e10, t6) && Ve3(r6, t6, e10[t6]);
  return r6;
};
var Un2 = (r6, e10) => $n3(r6, zn3(e10));
var k5 = (r6, e10, t6) => Ve3(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var _i2 = class extends y3 {
  constructor(e10, t6) {
    super(e10, t6), this.logger = e10, this.core = t6, k5(this, "messages", /* @__PURE__ */ new Map()), k5(this, "messagesWithoutClientAck", /* @__PURE__ */ new Map()), k5(this, "name", Ot3), k5(this, "version", Rt3), k5(this, "initialized", false), k5(this, "storagePrefix", B2), k5(this, "init", async () => {
      if (!this.initialized) {
        this.logger.trace("Initialized");
        try {
          const i8 = await this.getRelayerMessages();
          typeof i8 < "u" && (this.messages = i8);
          const s8 = await this.getRelayerMessagesWithoutClientAck();
          typeof s8 < "u" && (this.messagesWithoutClientAck = s8), this.logger.debug(`Successfully Restored records for ${this.name}`), this.logger.trace({ type: "method", method: "restore", size: this.messages.size });
        } catch (i8) {
          this.logger.debug(`Failed to Restore records for ${this.name}`), this.logger.error(i8);
        } finally {
          this.initialized = true;
        }
      }
    }), k5(this, "set", async (i8, s8, n11) => {
      this.isInitialized();
      const o10 = kc(s8);
      let a5 = this.messages.get(i8);
      if (typeof a5 > "u" && (a5 = {}), typeof a5[o10] < "u") return o10;
      if (a5[o10] = s8, this.messages.set(i8, a5), n11 === le3.inbound) {
        const c9 = this.messagesWithoutClientAck.get(i8) || {};
        this.messagesWithoutClientAck.set(i8, Un2(jn3({}, c9), { [o10]: s8 }));
      }
      return await this.persist(), o10;
    }), k5(this, "get", (i8) => {
      this.isInitialized();
      let s8 = this.messages.get(i8);
      return typeof s8 > "u" && (s8 = {}), s8;
    }), k5(this, "getWithoutAck", (i8) => {
      this.isInitialized();
      const s8 = {};
      for (const n11 of i8) {
        const o10 = this.messagesWithoutClientAck.get(n11) || {};
        s8[n11] = Object.values(o10);
      }
      return s8;
    }), k5(this, "has", (i8, s8) => {
      this.isInitialized();
      const n11 = this.get(i8), o10 = kc(s8);
      return typeof n11[o10] < "u";
    }), k5(this, "ack", async (i8, s8) => {
      this.isInitialized();
      const n11 = this.messagesWithoutClientAck.get(i8);
      if (typeof n11 > "u") return;
      const o10 = kc(s8);
      delete n11[o10], Object.keys(n11).length === 0 ? this.messagesWithoutClientAck.delete(i8) : this.messagesWithoutClientAck.set(i8, n11), await this.persist();
    }), k5(this, "del", async (i8) => {
      this.isInitialized(), this.messages.delete(i8), this.messagesWithoutClientAck.delete(i8), await this.persist();
    }), this.logger = E2(e10, this.name), this.core = t6;
  }
  get context() {
    return y2(this.logger);
  }
  get storageKey() {
    return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
  }
  get storageKeyWithoutClientAck() {
    return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name + "_withoutClientAck";
  }
  async setRelayerMessages(e10) {
    await this.core.storage.setItem(this.storageKey, fi(e10));
  }
  async setRelayerMessagesWithoutClientAck(e10) {
    await this.core.storage.setItem(this.storageKeyWithoutClientAck, fi(e10));
  }
  async getRelayerMessages() {
    const e10 = await this.core.storage.getItem(this.storageKey);
    return typeof e10 < "u" ? li(e10) : void 0;
  }
  async getRelayerMessagesWithoutClientAck() {
    const e10 = await this.core.storage.getItem(this.storageKeyWithoutClientAck);
    return typeof e10 < "u" ? li(e10) : void 0;
  }
  async persist() {
    await this.setRelayerMessages(this.messages), await this.setRelayerMessagesWithoutClientAck(this.messagesWithoutClientAck);
  }
  isInitialized() {
    if (!this.initialized) {
      const { message: e10 } = ht2("NOT_INITIALIZED", this.name);
      throw new Error(e10);
    }
  }
};
var Fn3 = Object.defineProperty;
var Mn3 = Object.defineProperties;
var Kn3 = Object.getOwnPropertyDescriptors;
var Ei2 = Object.getOwnPropertySymbols;
var Bn2 = Object.prototype.hasOwnProperty;
var Vn3 = Object.prototype.propertyIsEnumerable;
var qe3 = (r6, e10, t6) => e10 in r6 ? Fn3(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var Ie3 = (r6, e10) => {
  for (var t6 in e10 || (e10 = {})) Bn2.call(e10, t6) && qe3(r6, t6, e10[t6]);
  if (Ei2) for (var t6 of Ei2(e10)) Vn3.call(e10, t6) && qe3(r6, t6, e10[t6]);
  return r6;
};
var Ge3 = (r6, e10) => Mn3(r6, Kn3(e10));
var V3 = (r6, e10, t6) => qe3(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var qn2 = class extends m2 {
  constructor(e10, t6) {
    super(e10, t6), this.relayer = e10, this.logger = t6, V3(this, "events", new import_events7.EventEmitter()), V3(this, "name", At2), V3(this, "queue", /* @__PURE__ */ new Map()), V3(this, "publishTimeout", (0, import_time4.toMiliseconds)(import_time4.ONE_MINUTE)), V3(this, "initialPublishTimeout", (0, import_time4.toMiliseconds)(import_time4.ONE_SECOND * 15)), V3(this, "needsTransportRestart", false), V3(this, "publish", async (i8, s8, n11) => {
      var o10;
      this.logger.debug("Publishing Payload"), this.logger.trace({ type: "method", method: "publish", params: { topic: i8, message: s8, opts: n11 } });
      const a5 = n11?.ttl || je3, c9 = Zc(n11), h8 = n11?.prompt || false, l12 = n11?.tag || 0, d6 = n11?.id || getBigIntRpcId().toString(), g4 = { topic: i8, message: s8, opts: { ttl: a5, relay: c9, prompt: h8, tag: l12, id: d6, attestation: n11?.attestation, tvf: n11?.tvf } }, _4 = `Failed to publish payload, please try again. id:${d6} tag:${l12}`;
      try {
        const u4 = new Promise(async (b6) => {
          const x5 = ({ id: D3 }) => {
            g4.opts.id === D3 && (this.removeRequestFromQueue(D3), this.relayer.events.removeListener(C3.publish, x5), b6(g4));
          };
          this.relayer.events.on(C3.publish, x5);
          const I4 = yi(new Promise((D3, j3) => {
            this.rpcPublish({ topic: i8, message: s8, ttl: a5, prompt: h8, tag: l12, id: d6, attestation: n11?.attestation, tvf: n11?.tvf }).then(D3).catch((T4) => {
              this.logger.warn(T4, T4?.message), j3(T4);
            });
          }), this.initialPublishTimeout, `Failed initial publish, retrying.... id:${d6} tag:${l12}`);
          try {
            await I4, this.events.removeListener(C3.publish, x5);
          } catch (D3) {
            this.queue.set(d6, Ge3(Ie3({}, g4), { attempt: 1 })), this.logger.warn(D3, D3?.message);
          }
        });
        this.logger.trace({ type: "method", method: "publish", params: { id: d6, topic: i8, message: s8, opts: n11 } }), await yi(u4, this.publishTimeout, _4);
      } catch (u4) {
        if (this.logger.debug("Failed to Publish Payload"), this.logger.error(u4), (o10 = n11?.internal) != null && o10.throwOnFailedPublish) throw u4;
      } finally {
        this.queue.delete(d6);
      }
    }), V3(this, "on", (i8, s8) => {
      this.events.on(i8, s8);
    }), V3(this, "once", (i8, s8) => {
      this.events.once(i8, s8);
    }), V3(this, "off", (i8, s8) => {
      this.events.off(i8, s8);
    }), V3(this, "removeListener", (i8, s8) => {
      this.events.removeListener(i8, s8);
    }), this.relayer = e10, this.logger = E2(t6, this.name), this.registerEventListeners();
  }
  get context() {
    return y2(this.logger);
  }
  async rpcPublish(e10) {
    var t6, i8, s8, n11;
    const { topic: o10, message: a5, ttl: c9 = je3, prompt: h8, tag: l12, id: d6, attestation: g4, tvf: _4 } = e10, u4 = { method: Yc(Zc().protocol).publish, params: Ie3({ topic: o10, message: a5, ttl: c9, prompt: h8, tag: l12, attestation: g4 }, _4), id: d6 };
    Et2((t6 = u4.params) == null ? void 0 : t6.prompt) && ((i8 = u4.params) == null || delete i8.prompt), Et2((s8 = u4.params) == null ? void 0 : s8.tag) && ((n11 = u4.params) == null || delete n11.tag), this.logger.debug("Outgoing Relay Payload"), this.logger.trace({ type: "message", direction: "outgoing", request: u4 });
    const b6 = await this.relayer.request(u4);
    return this.relayer.events.emit(C3.publish, e10), this.logger.debug("Successfully Published Payload"), b6;
  }
  removeRequestFromQueue(e10) {
    this.queue.delete(e10);
  }
  checkQueue() {
    this.queue.forEach(async (e10, t6) => {
      const i8 = e10.attempt + 1;
      this.queue.set(t6, Ge3(Ie3({}, e10), { attempt: i8 }));
      const { topic: s8, message: n11, opts: o10, attestation: a5 } = e10;
      this.logger.warn({}, `Publisher: queue->publishing: ${e10.opts.id}, tag: ${e10.opts.tag}, attempt: ${i8}`), await this.rpcPublish(Ge3(Ie3({}, e10), { topic: s8, message: n11, ttl: o10.ttl, prompt: o10.prompt, tag: o10.tag, id: o10.id, attestation: a5, tvf: o10.tvf })), this.logger.warn({}, `Publisher: queue->published: ${e10.opts.id}`);
    });
  }
  registerEventListeners() {
    this.relayer.core.heartbeat.on(r.pulse, () => {
      if (this.needsTransportRestart) {
        this.needsTransportRestart = false, this.relayer.events.emit(C3.connection_stalled);
        return;
      }
      this.checkQueue();
    }), this.relayer.on(C3.message_ack, (e10) => {
      this.removeRequestFromQueue(e10.id.toString());
    });
  }
};
var Gn3 = Object.defineProperty;
var Wn3 = (r6, e10, t6) => e10 in r6 ? Gn3(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var ne2 = (r6, e10, t6) => Wn3(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var Hn2 = class {
  constructor() {
    ne2(this, "map", /* @__PURE__ */ new Map()), ne2(this, "set", (e10, t6) => {
      const i8 = this.get(e10);
      this.exists(e10, t6) || this.map.set(e10, [...i8, t6]);
    }), ne2(this, "get", (e10) => this.map.get(e10) || []), ne2(this, "exists", (e10, t6) => this.get(e10).includes(t6)), ne2(this, "delete", (e10, t6) => {
      if (typeof t6 > "u") {
        this.map.delete(e10);
        return;
      }
      if (!this.map.has(e10)) return;
      const i8 = this.get(e10);
      if (!this.exists(e10, t6)) return;
      const s8 = i8.filter((n11) => n11 !== t6);
      if (!s8.length) {
        this.map.delete(e10);
        return;
      }
      this.map.set(e10, s8);
    }), ne2(this, "clear", () => {
      this.map.clear();
    });
  }
  get topics() {
    return Array.from(this.map.keys());
  }
};
var Yn3 = Object.defineProperty;
var Jn3 = Object.defineProperties;
var Xn3 = Object.getOwnPropertyDescriptors;
var Ii2 = Object.getOwnPropertySymbols;
var Zn3 = Object.prototype.hasOwnProperty;
var Qn3 = Object.prototype.propertyIsEnumerable;
var We3 = (r6, e10, t6) => e10 in r6 ? Yn3(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var ge3 = (r6, e10) => {
  for (var t6 in e10 || (e10 = {})) Zn3.call(e10, t6) && We3(r6, t6, e10[t6]);
  if (Ii2) for (var t6 of Ii2(e10)) Qn3.call(e10, t6) && We3(r6, t6, e10[t6]);
  return r6;
};
var He3 = (r6, e10) => Jn3(r6, Xn3(e10));
var f4 = (r6, e10, t6) => We3(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var Ti2 = class extends P {
  constructor(e10, t6) {
    super(e10, t6), this.relayer = e10, this.logger = t6, f4(this, "subscriptions", /* @__PURE__ */ new Map()), f4(this, "topicMap", new Hn2()), f4(this, "events", new import_events7.EventEmitter()), f4(this, "name", Ut2), f4(this, "version", Ft3), f4(this, "pending", /* @__PURE__ */ new Map()), f4(this, "cached", []), f4(this, "initialized", false), f4(this, "storagePrefix", B2), f4(this, "subscribeTimeout", (0, import_time4.toMiliseconds)(import_time4.ONE_MINUTE)), f4(this, "initialSubscribeTimeout", (0, import_time4.toMiliseconds)(import_time4.ONE_SECOND * 15)), f4(this, "clientId"), f4(this, "batchSubscribeTopicsLimit", 500), f4(this, "init", async () => {
      this.initialized || (this.logger.trace("Initialized"), this.registerEventListeners(), await this.restore()), this.initialized = true;
    }), f4(this, "subscribe", async (i8, s8) => {
      this.isInitialized(), this.logger.debug("Subscribing Topic"), this.logger.trace({ type: "method", method: "subscribe", params: { topic: i8, opts: s8 } });
      try {
        const n11 = Zc(s8), o10 = { topic: i8, relay: n11, transportType: s8?.transportType };
        this.pending.set(i8, o10);
        const a5 = await this.rpcSubscribe(i8, n11, s8);
        return typeof a5 == "string" && (this.onSubscribe(a5, o10), this.logger.debug("Successfully Subscribed Topic"), this.logger.trace({ type: "method", method: "subscribe", params: { topic: i8, opts: s8 } })), a5;
      } catch (n11) {
        throw this.logger.debug("Failed to Subscribe Topic"), this.logger.error(n11), n11;
      }
    }), f4(this, "unsubscribe", async (i8, s8) => {
      this.isInitialized(), typeof s8?.id < "u" ? await this.unsubscribeById(i8, s8.id, s8) : await this.unsubscribeByTopic(i8, s8);
    }), f4(this, "isSubscribed", (i8) => new Promise((s8) => {
      s8(this.topicMap.topics.includes(i8));
    })), f4(this, "isKnownTopic", (i8) => new Promise((s8) => {
      s8(this.topicMap.topics.includes(i8) || this.pending.has(i8) || this.cached.some((n11) => n11.topic === i8));
    })), f4(this, "on", (i8, s8) => {
      this.events.on(i8, s8);
    }), f4(this, "once", (i8, s8) => {
      this.events.once(i8, s8);
    }), f4(this, "off", (i8, s8) => {
      this.events.off(i8, s8);
    }), f4(this, "removeListener", (i8, s8) => {
      this.events.removeListener(i8, s8);
    }), f4(this, "start", async () => {
      await this.onConnect();
    }), f4(this, "stop", async () => {
      await this.onDisconnect();
    }), f4(this, "restart", async () => {
      await this.restore(), await this.onRestart();
    }), f4(this, "checkPending", async () => {
      if (this.pending.size === 0 && (!this.initialized || !this.relayer.connected)) return;
      const i8 = [];
      this.pending.forEach((s8) => {
        i8.push(s8);
      }), await this.batchSubscribe(i8);
    }), f4(this, "registerEventListeners", () => {
      this.relayer.core.heartbeat.on(r.pulse, async () => {
        await this.checkPending();
      }), this.events.on($.created, async (i8) => {
        const s8 = $.created;
        this.logger.info(`Emitting ${s8}`), this.logger.debug({ type: "event", event: s8, data: i8 }), await this.persist();
      }), this.events.on($.deleted, async (i8) => {
        const s8 = $.deleted;
        this.logger.info(`Emitting ${s8}`), this.logger.debug({ type: "event", event: s8, data: i8 }), await this.persist();
      });
    }), this.relayer = e10, this.logger = E2(t6, this.name), this.clientId = "";
  }
  get context() {
    return y2(this.logger);
  }
  get storageKey() {
    return this.storagePrefix + this.version + this.relayer.core.customStoragePrefix + "//" + this.name;
  }
  get length() {
    return this.subscriptions.size;
  }
  get ids() {
    return Array.from(this.subscriptions.keys());
  }
  get values() {
    return Array.from(this.subscriptions.values());
  }
  get topics() {
    return this.topicMap.topics;
  }
  get hasAnyTopics() {
    return this.topicMap.topics.length > 0 || this.pending.size > 0 || this.cached.length > 0 || this.subscriptions.size > 0;
  }
  hasSubscription(e10, t6) {
    let i8 = false;
    try {
      i8 = this.getSubscription(e10).topic === t6;
    } catch {
    }
    return i8;
  }
  reset() {
    this.cached = [], this.initialized = true;
  }
  onDisable() {
    this.values.length > 0 && (this.cached = this.values), this.subscriptions.clear(), this.topicMap.clear();
  }
  async unsubscribeByTopic(e10, t6) {
    const i8 = this.topicMap.get(e10);
    await Promise.all(i8.map(async (s8) => await this.unsubscribeById(e10, s8, t6)));
  }
  async unsubscribeById(e10, t6, i8) {
    this.logger.debug("Unsubscribing Topic"), this.logger.trace({ type: "method", method: "unsubscribe", params: { topic: e10, id: t6, opts: i8 } });
    try {
      const s8 = Zc(i8);
      await this.restartToComplete({ topic: e10, id: t6, relay: s8 }), await this.rpcUnsubscribe(e10, t6, s8);
      const n11 = Nt2("USER_DISCONNECTED", `${this.name}, ${e10}`);
      await this.onUnsubscribe(e10, t6, n11), this.logger.debug("Successfully Unsubscribed Topic"), this.logger.trace({ type: "method", method: "unsubscribe", params: { topic: e10, id: t6, opts: i8 } });
    } catch (s8) {
      throw this.logger.debug("Failed to Unsubscribe Topic"), this.logger.error(s8), s8;
    }
  }
  async rpcSubscribe(e10, t6, i8) {
    var s8;
    (!i8 || i8?.transportType === Q2.relay) && await this.restartToComplete({ topic: e10, id: e10, relay: t6 });
    const n11 = { method: Yc(t6.protocol).subscribe, params: { topic: e10 } };
    this.logger.debug("Outgoing Relay Payload"), this.logger.trace({ type: "payload", direction: "outgoing", request: n11 });
    const o10 = (s8 = i8?.internal) == null ? void 0 : s8.throwOnFailedPublish;
    try {
      const a5 = await this.getSubscriptionId(e10);
      if (i8?.transportType === Q2.link_mode) return setTimeout(() => {
        (this.relayer.connected || this.relayer.connecting) && this.relayer.request(n11).catch((l12) => this.logger.warn(l12));
      }, (0, import_time4.toMiliseconds)(import_time4.ONE_SECOND)), a5;
      const c9 = new Promise(async (l12) => {
        const d6 = (g4) => {
          g4.topic === e10 && (this.events.removeListener($.created, d6), l12(g4.id));
        };
        this.events.on($.created, d6);
        try {
          const g4 = await yi(new Promise((_4, u4) => {
            this.relayer.request(n11).catch((b6) => {
              this.logger.warn(b6, b6?.message), u4(b6);
            }).then(_4);
          }), this.initialSubscribeTimeout, `Subscribing to ${e10} failed, please try again`);
          this.events.removeListener($.created, d6), l12(g4);
        } catch {
        }
      }), h8 = await yi(c9, this.subscribeTimeout, `Subscribing to ${e10} failed, please try again`);
      if (!h8 && o10) throw new Error(`Subscribing to ${e10} failed, please try again`);
      return h8 ? a5 : null;
    } catch (a5) {
      if (this.logger.debug("Outgoing Relay Subscribe Payload stalled"), this.relayer.events.emit(C3.connection_stalled), o10) throw a5;
    }
    return null;
  }
  async rpcBatchSubscribe(e10) {
    if (!e10.length) return;
    const t6 = e10[0].relay, i8 = { method: Yc(t6.protocol).batchSubscribe, params: { topics: e10.map((s8) => s8.topic) } };
    this.logger.debug("Outgoing Relay Payload"), this.logger.trace({ type: "payload", direction: "outgoing", request: i8 });
    try {
      await await yi(new Promise((s8) => {
        this.relayer.request(i8).catch((n11) => this.logger.warn(n11)).then(s8);
      }), this.subscribeTimeout, "rpcBatchSubscribe failed, please try again");
    } catch {
      this.relayer.events.emit(C3.connection_stalled);
    }
  }
  async rpcBatchFetchMessages(e10) {
    if (!e10.length) return;
    const t6 = e10[0].relay, i8 = { method: Yc(t6.protocol).batchFetchMessages, params: { topics: e10.map((n11) => n11.topic) } };
    this.logger.debug("Outgoing Relay Payload"), this.logger.trace({ type: "payload", direction: "outgoing", request: i8 });
    let s8;
    try {
      s8 = await await yi(new Promise((n11, o10) => {
        this.relayer.request(i8).catch((a5) => {
          this.logger.warn(a5), o10(a5);
        }).then(n11);
      }), this.subscribeTimeout, "rpcBatchFetchMessages failed, please try again");
    } catch {
      this.relayer.events.emit(C3.connection_stalled);
    }
    return s8;
  }
  rpcUnsubscribe(e10, t6, i8) {
    const s8 = { method: Yc(i8.protocol).unsubscribe, params: { topic: e10, id: t6 } };
    return this.logger.debug("Outgoing Relay Payload"), this.logger.trace({ type: "payload", direction: "outgoing", request: s8 }), this.relayer.request(s8);
  }
  onSubscribe(e10, t6) {
    this.setSubscription(e10, He3(ge3({}, t6), { id: e10 })), this.pending.delete(t6.topic);
  }
  onBatchSubscribe(e10) {
    e10.length && e10.forEach((t6) => {
      this.setSubscription(t6.id, ge3({}, t6)), this.pending.delete(t6.topic);
    });
  }
  async onUnsubscribe(e10, t6, i8) {
    this.events.removeAllListeners(t6), this.hasSubscription(t6, e10) && this.deleteSubscription(t6, i8), await this.relayer.messages.del(e10);
  }
  async setRelayerSubscriptions(e10) {
    await this.relayer.core.storage.setItem(this.storageKey, e10);
  }
  async getRelayerSubscriptions() {
    return await this.relayer.core.storage.getItem(this.storageKey);
  }
  setSubscription(e10, t6) {
    this.logger.debug("Setting subscription"), this.logger.trace({ type: "method", method: "setSubscription", id: e10, subscription: t6 }), this.addSubscription(e10, t6);
  }
  addSubscription(e10, t6) {
    this.subscriptions.set(e10, ge3({}, t6)), this.topicMap.set(t6.topic, e10), this.events.emit($.created, t6);
  }
  getSubscription(e10) {
    this.logger.debug("Getting subscription"), this.logger.trace({ type: "method", method: "getSubscription", id: e10 });
    const t6 = this.subscriptions.get(e10);
    if (!t6) {
      const { message: i8 } = ht2("NO_MATCHING_KEY", `${this.name}: ${e10}`);
      throw new Error(i8);
    }
    return t6;
  }
  deleteSubscription(e10, t6) {
    this.logger.debug("Deleting subscription"), this.logger.trace({ type: "method", method: "deleteSubscription", id: e10, reason: t6 });
    const i8 = this.getSubscription(e10);
    this.subscriptions.delete(e10), this.topicMap.delete(i8.topic, e10), this.events.emit($.deleted, He3(ge3({}, i8), { reason: t6 }));
  }
  async persist() {
    await this.setRelayerSubscriptions(this.values), this.events.emit($.sync);
  }
  async onRestart() {
    if (this.cached.length) {
      const e10 = [...this.cached], t6 = Math.ceil(this.cached.length / this.batchSubscribeTopicsLimit);
      for (let i8 = 0; i8 < t6; i8++) {
        const s8 = e10.splice(0, this.batchSubscribeTopicsLimit);
        await this.batchSubscribe(s8);
      }
    }
    this.events.emit($.resubscribed);
  }
  async restore() {
    try {
      const e10 = await this.getRelayerSubscriptions();
      if (typeof e10 > "u" || !e10.length) return;
      if (this.subscriptions.size) {
        const { message: t6 } = ht2("RESTORE_WILL_OVERRIDE", this.name);
        throw this.logger.error(t6), this.logger.error(`${this.name}: ${JSON.stringify(this.values)}`), new Error(t6);
      }
      this.cached = e10, this.logger.debug(`Successfully Restored subscriptions for ${this.name}`), this.logger.trace({ type: "method", method: "restore", subscriptions: this.values });
    } catch (e10) {
      this.logger.debug(`Failed to Restore subscriptions for ${this.name}`), this.logger.error(e10);
    }
  }
  async batchSubscribe(e10) {
    e10.length && (await this.rpcBatchSubscribe(e10), this.onBatchSubscribe(await Promise.all(e10.map(async (t6) => He3(ge3({}, t6), { id: await this.getSubscriptionId(t6.topic) })))));
  }
  async batchFetchMessages(e10) {
    if (!e10.length) return;
    this.logger.trace(`Fetching batch messages for ${e10.length} subscriptions`);
    const t6 = await this.rpcBatchFetchMessages(e10);
    t6 && t6.messages && (await Ni((0, import_time4.toMiliseconds)(import_time4.ONE_SECOND)), await this.relayer.handleBatchMessageEvents(t6.messages));
  }
  async onConnect() {
    await this.restart(), this.reset();
  }
  onDisconnect() {
    this.onDisable();
  }
  isInitialized() {
    if (!this.initialized) {
      const { message: e10 } = ht2("NOT_INITIALIZED", this.name);
      throw new Error(e10);
    }
  }
  async restartToComplete(e10) {
    !this.relayer.connected && !this.relayer.connecting && (this.cached.push(e10), await this.relayer.transportOpen());
  }
  async getClientId() {
    return this.clientId || (this.clientId = await this.relayer.core.crypto.getClientId()), this.clientId;
  }
  async getSubscriptionId(e10) {
    return kc(e10 + await this.getClientId());
  }
};
var eo3 = Object.defineProperty;
var Ci2 = Object.getOwnPropertySymbols;
var to3 = Object.prototype.hasOwnProperty;
var io3 = Object.prototype.propertyIsEnumerable;
var Ye3 = (r6, e10, t6) => e10 in r6 ? eo3(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var Pi2 = (r6, e10) => {
  for (var t6 in e10 || (e10 = {})) to3.call(e10, t6) && Ye3(r6, t6, e10[t6]);
  if (Ci2) for (var t6 of Ci2(e10)) io3.call(e10, t6) && Ye3(r6, t6, e10[t6]);
  return r6;
};
var y4 = (r6, e10, t6) => Ye3(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var Si2 = class extends d2 {
  constructor(e10) {
    super(e10), y4(this, "protocol", "wc"), y4(this, "version", 2), y4(this, "core"), y4(this, "logger"), y4(this, "events", new import_events7.EventEmitter()), y4(this, "provider"), y4(this, "messages"), y4(this, "subscriber"), y4(this, "publisher"), y4(this, "name", $t3), y4(this, "transportExplicitlyClosed", false), y4(this, "initialized", false), y4(this, "connectionAttemptInProgress", false), y4(this, "relayUrl"), y4(this, "projectId"), y4(this, "packageName"), y4(this, "bundleId"), y4(this, "hasExperiencedNetworkDisruption", false), y4(this, "pingTimeout"), y4(this, "heartBeatTimeout", (0, import_time4.toMiliseconds)(import_time4.THIRTY_SECONDS + import_time4.FIVE_SECONDS)), y4(this, "reconnectTimeout"), y4(this, "connectPromise"), y4(this, "reconnectInProgress", false), y4(this, "requestsInFlight", []), y4(this, "connectTimeout", (0, import_time4.toMiliseconds)(import_time4.ONE_SECOND * 15)), y4(this, "request", async (t6) => {
      var i8, s8;
      this.logger.debug("Publishing Request Payload");
      const n11 = t6.id || getBigIntRpcId().toString();
      await this.toEstablishConnection();
      try {
        this.logger.trace({ id: n11, method: t6.method, topic: (i8 = t6.params) == null ? void 0 : i8.topic }, "relayer.request - publishing...");
        const o10 = `${n11}:${((s8 = t6.params) == null ? void 0 : s8.tag) || ""}`;
        this.requestsInFlight.push(o10);
        const a5 = await this.provider.request(t6);
        return this.requestsInFlight = this.requestsInFlight.filter((c9) => c9 !== o10), a5;
      } catch (o10) {
        throw this.logger.debug(`Failed to Publish Request: ${n11}`), o10;
      }
    }), y4(this, "resetPingTimeout", () => {
      _e2() && (clearTimeout(this.pingTimeout), this.pingTimeout = setTimeout(() => {
        var t6, i8, s8, n11;
        try {
          this.logger.debug({}, "pingTimeout: Connection stalled, terminating..."), (n11 = (s8 = (i8 = (t6 = this.provider) == null ? void 0 : t6.connection) == null ? void 0 : i8.socket) == null ? void 0 : s8.terminate) == null || n11.call(s8);
        } catch (o10) {
          this.logger.warn(o10, o10?.message);
        }
      }, this.heartBeatTimeout));
    }), y4(this, "onPayloadHandler", (t6) => {
      this.onProviderPayload(t6), this.resetPingTimeout();
    }), y4(this, "onConnectHandler", () => {
      this.logger.warn({}, "Relayer connected \u{1F6DC}"), this.startPingTimeout(), this.events.emit(C3.connect);
    }), y4(this, "onDisconnectHandler", () => {
      this.logger.warn({}, "Relayer disconnected \u{1F6D1}"), this.requestsInFlight = [], this.onProviderDisconnect();
    }), y4(this, "onProviderErrorHandler", (t6) => {
      this.logger.fatal(`Fatal socket error: ${t6.message}`), this.events.emit(C3.error, t6), this.logger.fatal("Fatal socket error received, closing transport"), this.transportClose();
    }), y4(this, "registerProviderListeners", () => {
      this.provider.on(L2.payload, this.onPayloadHandler), this.provider.on(L2.connect, this.onConnectHandler), this.provider.on(L2.disconnect, this.onDisconnectHandler), this.provider.on(L2.error, this.onProviderErrorHandler);
    }), this.core = e10.core, this.logger = typeof e10.logger < "u" && typeof e10.logger != "string" ? E2(e10.logger, this.name) : (0, import_pino2.default)(k2({ level: e10.logger || Nt3 })), this.messages = new _i2(this.logger, e10.core), this.subscriber = new Ti2(this, this.logger), this.publisher = new qn2(this, this.logger), this.relayUrl = e10?.relayUrl || Ue2, this.projectId = e10.projectId, ei() ? this.packageName = ri() : ni() && (this.bundleId = ri()), this.provider = {};
  }
  async init() {
    if (this.logger.trace("Initialized"), this.registerEventListeners(), await Promise.all([this.messages.init(), this.subscriber.init()]), this.initialized = true, this.subscriber.hasAnyTopics) try {
      await this.transportOpen();
    } catch (e10) {
      this.logger.warn(e10, e10?.message);
    }
  }
  get context() {
    return y2(this.logger);
  }
  get connected() {
    var e10, t6, i8;
    return ((i8 = (t6 = (e10 = this.provider) == null ? void 0 : e10.connection) == null ? void 0 : t6.socket) == null ? void 0 : i8.readyState) === 1 || false;
  }
  get connecting() {
    var e10, t6, i8;
    return ((i8 = (t6 = (e10 = this.provider) == null ? void 0 : e10.connection) == null ? void 0 : t6.socket) == null ? void 0 : i8.readyState) === 0 || this.connectPromise !== void 0 || false;
  }
  async publish(e10, t6, i8) {
    this.isInitialized(), await this.publisher.publish(e10, t6, i8), await this.recordMessageEvent({ topic: e10, message: t6, publishedAt: Date.now(), transportType: Q2.relay }, le3.outbound);
  }
  async subscribe(e10, t6) {
    var i8, s8, n11;
    this.isInitialized(), (!(t6 != null && t6.transportType) || t6?.transportType === "relay") && await this.toEstablishConnection();
    const o10 = typeof ((i8 = t6?.internal) == null ? void 0 : i8.throwOnFailedPublish) > "u" ? true : (s8 = t6?.internal) == null ? void 0 : s8.throwOnFailedPublish;
    let a5 = ((n11 = this.subscriber.topicMap.get(e10)) == null ? void 0 : n11[0]) || "", c9;
    const h8 = (l12) => {
      l12.topic === e10 && (this.subscriber.off($.created, h8), c9());
    };
    return await Promise.all([new Promise((l12) => {
      c9 = l12, this.subscriber.on($.created, h8);
    }), new Promise(async (l12, d6) => {
      a5 = await this.subscriber.subscribe(e10, Pi2({ internal: { throwOnFailedPublish: o10 } }, t6)).catch((g4) => {
        o10 && d6(g4);
      }) || a5, l12();
    })]), a5;
  }
  async unsubscribe(e10, t6) {
    this.isInitialized(), await this.subscriber.unsubscribe(e10, t6);
  }
  on(e10, t6) {
    this.events.on(e10, t6);
  }
  once(e10, t6) {
    this.events.once(e10, t6);
  }
  off(e10, t6) {
    this.events.off(e10, t6);
  }
  removeListener(e10, t6) {
    this.events.removeListener(e10, t6);
  }
  async transportDisconnect() {
    this.provider.disconnect && (this.hasExperiencedNetworkDisruption || this.connected) ? await yi(this.provider.disconnect(), 2e3, "provider.disconnect()").catch(() => this.onProviderDisconnect()) : this.onProviderDisconnect();
  }
  async transportClose() {
    this.transportExplicitlyClosed = true, await this.transportDisconnect();
  }
  async transportOpen(e10) {
    if (!this.subscriber.hasAnyTopics) {
      this.logger.warn("Starting WS connection skipped because the client has no topics to work with.");
      return;
    }
    if (this.connectPromise ? (this.logger.debug({}, "Waiting for existing connection attempt to resolve..."), await this.connectPromise, this.logger.debug({}, "Existing connection attempt resolved")) : (this.connectPromise = new Promise(async (t6, i8) => {
      await this.connect(e10).then(t6).catch(i8).finally(() => {
        this.connectPromise = void 0;
      });
    }), await this.connectPromise), !this.connected) throw new Error(`Couldn't establish socket connection to the relay server: ${this.relayUrl}`);
  }
  async restartTransport(e10) {
    this.logger.debug({}, "Restarting transport..."), !this.connectionAttemptInProgress && (this.relayUrl = e10 || this.relayUrl, await this.confirmOnlineStateOrThrow(), await this.transportClose(), await this.transportOpen());
  }
  async confirmOnlineStateOrThrow() {
    if (!await Na()) throw new Error("No internet connection detected. Please restart your network and try again.");
  }
  async handleBatchMessageEvents(e10) {
    if (e10?.length === 0) {
      this.logger.trace("Batch message events is empty. Ignoring...");
      return;
    }
    const t6 = e10.sort((i8, s8) => i8.publishedAt - s8.publishedAt);
    this.logger.debug(`Batch of ${t6.length} message events sorted`);
    for (const i8 of t6) try {
      await this.onMessageEvent(i8);
    } catch (s8) {
      this.logger.warn(s8, "Error while processing batch message event: " + s8?.message);
    }
    this.logger.trace(`Batch of ${t6.length} message events processed`);
  }
  async onLinkMessageEvent(e10, t6) {
    const { topic: i8 } = e10;
    if (!t6.sessionExists) {
      const s8 = Ei(import_time4.FIVE_MINUTES), n11 = { topic: i8, expiry: s8, relay: { protocol: "irn" }, active: false };
      await this.core.pairing.pairings.set(i8, n11);
    }
    this.events.emit(C3.message, e10), await this.recordMessageEvent(e10, le3.inbound);
  }
  async connect(e10) {
    await this.confirmOnlineStateOrThrow(), e10 && e10 !== this.relayUrl && (this.relayUrl = e10, await this.transportDisconnect()), this.connectionAttemptInProgress = true, this.transportExplicitlyClosed = false;
    let t6 = 1;
    for (; t6 < 6; ) {
      try {
        if (this.transportExplicitlyClosed) break;
        this.logger.debug({}, `Connecting to ${this.relayUrl}, attempt: ${t6}...`), await this.createProvider(), await new Promise(async (i8, s8) => {
          const n11 = () => {
            s8(new Error("Connection interrupted while trying to subscribe"));
          };
          this.provider.once(L2.disconnect, n11), await yi(new Promise((o10, a5) => {
            this.provider.connect().then(o10).catch(a5);
          }), this.connectTimeout, `Socket stalled when trying to connect to ${this.relayUrl}`).catch((o10) => {
            s8(o10);
          }).finally(() => {
            this.provider.off(L2.disconnect, n11), clearTimeout(this.reconnectTimeout);
          }), await new Promise(async (o10, a5) => {
            const c9 = () => {
              a5(new Error("Connection interrupted while trying to subscribe"));
            };
            this.provider.once(L2.disconnect, c9), await this.subscriber.start().then(o10).catch(a5).finally(() => {
              this.provider.off(L2.disconnect, c9);
            });
          }), this.hasExperiencedNetworkDisruption = false, i8();
        });
      } catch (i8) {
        await this.subscriber.stop();
        const s8 = i8;
        this.logger.warn({}, s8.message), this.hasExperiencedNetworkDisruption = true;
      } finally {
        this.connectionAttemptInProgress = false;
      }
      if (this.connected) {
        this.logger.debug({}, `Connected to ${this.relayUrl} successfully on attempt: ${t6}`);
        break;
      }
      await new Promise((i8) => setTimeout(i8, (0, import_time4.toMiliseconds)(t6 * 1))), t6++;
    }
  }
  startPingTimeout() {
    var e10, t6, i8, s8, n11;
    if (_e2()) try {
      (t6 = (e10 = this.provider) == null ? void 0 : e10.connection) != null && t6.socket && ((n11 = (s8 = (i8 = this.provider) == null ? void 0 : i8.connection) == null ? void 0 : s8.socket) == null || n11.on("ping", () => {
        this.resetPingTimeout();
      })), this.resetPingTimeout();
    } catch (o10) {
      this.logger.warn(o10, o10?.message);
    }
  }
  async createProvider() {
    this.provider.connection && this.unregisterProviderListeners();
    const e10 = await this.core.crypto.signJWT(this.relayUrl);
    this.provider = new o3(new f3(si({ sdkVersion: _e3, protocol: this.protocol, version: this.version, relayUrl: this.relayUrl, projectId: this.projectId, auth: e10, useOnCloseEvent: true, bundleId: this.bundleId, packageName: this.packageName }))), this.registerProviderListeners();
  }
  async recordMessageEvent(e10, t6) {
    const { topic: i8, message: s8 } = e10;
    await this.messages.set(i8, s8, t6);
  }
  async shouldIgnoreMessageEvent(e10) {
    const { topic: t6, message: i8 } = e10;
    if (!i8 || i8.length === 0) return this.logger.warn(`Ignoring invalid/empty message: ${i8}`), true;
    if (!await this.subscriber.isKnownTopic(t6)) return this.logger.warn(`Ignoring message for unknown topic ${t6}`), true;
    const s8 = this.messages.has(t6, i8);
    return s8 && this.logger.warn(`Ignoring duplicate message: ${i8}`), s8;
  }
  async onProviderPayload(e10) {
    if (this.logger.debug("Incoming Relay Payload"), this.logger.trace({ type: "payload", direction: "incoming", payload: e10 }), isJsonRpcRequest(e10)) {
      if (!e10.method.endsWith(zt2)) return;
      const t6 = e10.params, { topic: i8, message: s8, publishedAt: n11, attestation: o10 } = t6.data, a5 = { topic: i8, message: s8, publishedAt: n11, transportType: Q2.relay, attestation: o10 };
      this.logger.debug("Emitting Relayer Payload"), this.logger.trace(Pi2({ type: "event", event: t6.id }, a5)), this.events.emit(t6.id, a5), await this.acknowledgePayload(e10), await this.onMessageEvent(a5);
    } else isJsonRpcResponse(e10) && this.events.emit(C3.message_ack, e10);
  }
  async onMessageEvent(e10) {
    await this.shouldIgnoreMessageEvent(e10) || (await this.recordMessageEvent(e10, le3.inbound), this.events.emit(C3.message, e10));
  }
  async acknowledgePayload(e10) {
    const t6 = formatJsonRpcResult(e10.id, true);
    await this.provider.connection.send(t6);
  }
  unregisterProviderListeners() {
    this.provider.off(L2.payload, this.onPayloadHandler), this.provider.off(L2.connect, this.onConnectHandler), this.provider.off(L2.disconnect, this.onDisconnectHandler), this.provider.off(L2.error, this.onProviderErrorHandler), clearTimeout(this.pingTimeout);
  }
  async registerEventListeners() {
    let e10 = await Na();
    Ua(async (t6) => {
      e10 !== t6 && (e10 = t6, t6 ? await this.transportOpen().catch((i8) => this.logger.error(i8, i8?.message)) : (this.hasExperiencedNetworkDisruption = true, await this.transportDisconnect(), this.transportExplicitlyClosed = false));
    }), this.core.heartbeat.on(r.pulse, async () => {
      if (!this.transportExplicitlyClosed && !this.connected && Ta()) try {
        await this.confirmOnlineStateOrThrow(), await this.transportOpen();
      } catch (t6) {
        this.logger.warn(t6, t6?.message);
      }
    });
  }
  async onProviderDisconnect() {
    clearTimeout(this.pingTimeout), this.events.emit(C3.disconnect), this.connectionAttemptInProgress = false, !this.reconnectInProgress && (this.reconnectInProgress = true, await this.subscriber.stop(), this.subscriber.hasAnyTopics && (this.transportExplicitlyClosed || (this.reconnectTimeout = setTimeout(async () => {
      await this.transportOpen().catch((e10) => this.logger.error(e10, e10?.message)), this.reconnectTimeout = void 0, this.reconnectInProgress = false;
    }, (0, import_time4.toMiliseconds)(Lt3)))));
  }
  isInitialized() {
    if (!this.initialized) {
      const { message: e10 } = ht2("NOT_INITIALIZED", this.name);
      throw new Error(e10);
    }
  }
  async toEstablishConnection() {
    if (await this.confirmOnlineStateOrThrow(), !this.connected) {
      if (this.connectPromise) {
        await this.connectPromise;
        return;
      }
      await this.connect();
    }
  }
};
function so3() {
}
function Oi2(r6) {
  if (!r6 || typeof r6 != "object") return false;
  const e10 = Object.getPrototypeOf(r6);
  return e10 === null || e10 === Object.prototype || Object.getPrototypeOf(e10) === null ? Object.prototype.toString.call(r6) === "[object Object]" : false;
}
function Ri2(r6) {
  return Object.getOwnPropertySymbols(r6).filter((e10) => Object.prototype.propertyIsEnumerable.call(r6, e10));
}
function Ai2(r6) {
  return r6 == null ? r6 === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(r6);
}
var ro3 = "[object RegExp]";
var no3 = "[object String]";
var oo3 = "[object Number]";
var ao3 = "[object Boolean]";
var xi2 = "[object Arguments]";
var co3 = "[object Symbol]";
var ho3 = "[object Date]";
var lo3 = "[object Map]";
var uo3 = "[object Set]";
var go3 = "[object Array]";
var po3 = "[object Function]";
var yo3 = "[object ArrayBuffer]";
var Je3 = "[object Object]";
var bo3 = "[object Error]";
var mo3 = "[object DataView]";
var fo3 = "[object Uint8Array]";
var Do2 = "[object Uint8ClampedArray]";
var vo3 = "[object Uint16Array]";
var wo3 = "[object Uint32Array]";
var _o3 = "[object BigUint64Array]";
var Eo3 = "[object Int8Array]";
var Io3 = "[object Int16Array]";
var To3 = "[object Int32Array]";
var Co3 = "[object BigInt64Array]";
var Po3 = "[object Float32Array]";
var So3 = "[object Float64Array]";
function Oo3(r6, e10) {
  return r6 === e10 || Number.isNaN(r6) && Number.isNaN(e10);
}
function Ro3(r6, e10, t6) {
  return pe3(r6, e10, void 0, void 0, void 0, void 0, t6);
}
function pe3(r6, e10, t6, i8, s8, n11, o10) {
  const a5 = o10(r6, e10, t6, i8, s8, n11);
  if (a5 !== void 0) return a5;
  if (typeof r6 == typeof e10) switch (typeof r6) {
    case "bigint":
    case "string":
    case "boolean":
    case "symbol":
    case "undefined":
      return r6 === e10;
    case "number":
      return r6 === e10 || Object.is(r6, e10);
    case "function":
      return r6 === e10;
    case "object":
      return ye3(r6, e10, n11, o10);
  }
  return ye3(r6, e10, n11, o10);
}
function ye3(r6, e10, t6, i8) {
  if (Object.is(r6, e10)) return true;
  let s8 = Ai2(r6), n11 = Ai2(e10);
  if (s8 === xi2 && (s8 = Je3), n11 === xi2 && (n11 = Je3), s8 !== n11) return false;
  switch (s8) {
    case no3:
      return r6.toString() === e10.toString();
    case oo3: {
      const c9 = r6.valueOf(), h8 = e10.valueOf();
      return Oo3(c9, h8);
    }
    case ao3:
    case ho3:
    case co3:
      return Object.is(r6.valueOf(), e10.valueOf());
    case ro3:
      return r6.source === e10.source && r6.flags === e10.flags;
    case po3:
      return r6 === e10;
  }
  t6 = t6 ?? /* @__PURE__ */ new Map();
  const o10 = t6.get(r6), a5 = t6.get(e10);
  if (o10 != null && a5 != null) return o10 === e10;
  t6.set(r6, e10), t6.set(e10, r6);
  try {
    switch (s8) {
      case lo3: {
        if (r6.size !== e10.size) return false;
        for (const [c9, h8] of r6.entries()) if (!e10.has(c9) || !pe3(h8, e10.get(c9), c9, r6, e10, t6, i8)) return false;
        return true;
      }
      case uo3: {
        if (r6.size !== e10.size) return false;
        const c9 = Array.from(r6.values()), h8 = Array.from(e10.values());
        for (let l12 = 0; l12 < c9.length; l12++) {
          const d6 = c9[l12], g4 = h8.findIndex((_4) => pe3(d6, _4, void 0, r6, e10, t6, i8));
          if (g4 === -1) return false;
          h8.splice(g4, 1);
        }
        return true;
      }
      case go3:
      case fo3:
      case Do2:
      case vo3:
      case wo3:
      case _o3:
      case Eo3:
      case Io3:
      case To3:
      case Co3:
      case Po3:
      case So3: {
        if (typeof Buffer < "u" && Buffer.isBuffer(r6) !== Buffer.isBuffer(e10) || r6.length !== e10.length) return false;
        for (let c9 = 0; c9 < r6.length; c9++) if (!pe3(r6[c9], e10[c9], c9, r6, e10, t6, i8)) return false;
        return true;
      }
      case yo3:
        return r6.byteLength !== e10.byteLength ? false : ye3(new Uint8Array(r6), new Uint8Array(e10), t6, i8);
      case mo3:
        return r6.byteLength !== e10.byteLength || r6.byteOffset !== e10.byteOffset ? false : ye3(new Uint8Array(r6), new Uint8Array(e10), t6, i8);
      case bo3:
        return r6.name === e10.name && r6.message === e10.message;
      case Je3: {
        if (!(ye3(r6.constructor, e10.constructor, t6, i8) || Oi2(r6) && Oi2(e10))) return false;
        const h8 = [...Object.keys(r6), ...Ri2(r6)], l12 = [...Object.keys(e10), ...Ri2(e10)];
        if (h8.length !== l12.length) return false;
        for (let d6 = 0; d6 < h8.length; d6++) {
          const g4 = h8[d6], _4 = r6[g4];
          if (!Object.hasOwn(e10, g4)) return false;
          const u4 = e10[g4];
          if (!pe3(_4, u4, g4, r6, e10, t6, i8)) return false;
        }
        return true;
      }
      default:
        return false;
    }
  } finally {
    t6.delete(r6), t6.delete(e10);
  }
}
function Ao3(r6, e10) {
  return Ro3(r6, e10, so3);
}
var xo3 = Object.defineProperty;
var Ni2 = Object.getOwnPropertySymbols;
var No3 = Object.prototype.hasOwnProperty;
var $o3 = Object.prototype.propertyIsEnumerable;
var Xe3 = (r6, e10, t6) => e10 in r6 ? xo3(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var $i2 = (r6, e10) => {
  for (var t6 in e10 || (e10 = {})) No3.call(e10, t6) && Xe3(r6, t6, e10[t6]);
  if (Ni2) for (var t6 of Ni2(e10)) $o3.call(e10, t6) && Xe3(r6, t6, e10[t6]);
  return r6;
};
var z3 = (r6, e10, t6) => Xe3(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var zi2 = class extends f2 {
  constructor(e10, t6, i8, s8 = B2, n11 = void 0) {
    super(e10, t6, i8, s8), this.core = e10, this.logger = t6, this.name = i8, z3(this, "map", /* @__PURE__ */ new Map()), z3(this, "version", kt3), z3(this, "cached", []), z3(this, "initialized", false), z3(this, "getKey"), z3(this, "storagePrefix", B2), z3(this, "recentlyDeleted", []), z3(this, "recentlyDeletedLimit", 200), z3(this, "init", async () => {
      this.initialized || (this.logger.trace("Initialized"), await this.restore(), this.cached.forEach((o10) => {
        this.getKey && o10 !== null && !Et2(o10) ? this.map.set(this.getKey(o10), o10) : la(o10) ? this.map.set(o10.id, o10) : da(o10) && this.map.set(o10.topic, o10);
      }), this.cached = [], this.initialized = true);
    }), z3(this, "set", async (o10, a5) => {
      this.isInitialized(), this.map.has(o10) ? await this.update(o10, a5) : (this.logger.debug("Setting value"), this.logger.trace({ type: "method", method: "set", key: o10, value: a5 }), this.map.set(o10, a5), await this.persist());
    }), z3(this, "get", (o10) => (this.isInitialized(), this.logger.debug("Getting value"), this.logger.trace({ type: "method", method: "get", key: o10 }), this.getData(o10))), z3(this, "getAll", (o10) => (this.isInitialized(), o10 ? this.values.filter((a5) => Object.keys(o10).every((c9) => Ao3(a5[c9], o10[c9]))) : this.values)), z3(this, "update", async (o10, a5) => {
      this.isInitialized(), this.logger.debug("Updating value"), this.logger.trace({ type: "method", method: "update", key: o10, update: a5 });
      const c9 = $i2($i2({}, this.getData(o10)), a5);
      this.map.set(o10, c9), await this.persist();
    }), z3(this, "delete", async (o10, a5) => {
      this.isInitialized(), this.map.has(o10) && (this.logger.debug("Deleting value"), this.logger.trace({ type: "method", method: "delete", key: o10, reason: a5 }), this.map.delete(o10), this.addToRecentlyDeleted(o10), await this.persist());
    }), this.logger = E2(t6, this.name), this.storagePrefix = s8, this.getKey = n11;
  }
  get context() {
    return y2(this.logger);
  }
  get storageKey() {
    return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
  }
  get length() {
    return this.map.size;
  }
  get keys() {
    return Array.from(this.map.keys());
  }
  get values() {
    return Array.from(this.map.values());
  }
  addToRecentlyDeleted(e10) {
    this.recentlyDeleted.push(e10), this.recentlyDeleted.length >= this.recentlyDeletedLimit && this.recentlyDeleted.splice(0, this.recentlyDeletedLimit / 2);
  }
  async setDataStore(e10) {
    await this.core.storage.setItem(this.storageKey, e10);
  }
  async getDataStore() {
    return await this.core.storage.getItem(this.storageKey);
  }
  getData(e10) {
    const t6 = this.map.get(e10);
    if (!t6) {
      if (this.recentlyDeleted.includes(e10)) {
        const { message: s8 } = ht2("MISSING_OR_INVALID", `Record was recently deleted - ${this.name}: ${e10}`);
        throw this.logger.error(s8), new Error(s8);
      }
      const { message: i8 } = ht2("NO_MATCHING_KEY", `${this.name}: ${e10}`);
      throw this.logger.error(i8), new Error(i8);
    }
    return t6;
  }
  async persist() {
    await this.setDataStore(this.values);
  }
  async restore() {
    try {
      const e10 = await this.getDataStore();
      if (typeof e10 > "u" || !e10.length) return;
      if (this.map.size) {
        const { message: t6 } = ht2("RESTORE_WILL_OVERRIDE", this.name);
        throw this.logger.error(t6), new Error(t6);
      }
      this.cached = e10, this.logger.debug(`Successfully Restored value for ${this.name}`), this.logger.trace({ type: "method", method: "restore", value: this.values });
    } catch (e10) {
      this.logger.debug(`Failed to Restore value for ${this.name}`), this.logger.error(e10);
    }
  }
  isInitialized() {
    if (!this.initialized) {
      const { message: e10 } = ht2("NOT_INITIALIZED", this.name);
      throw new Error(e10);
    }
  }
};
var zo2 = Object.defineProperty;
var Lo3 = (r6, e10, t6) => e10 in r6 ? zo2(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var p3 = (r6, e10, t6) => Lo3(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var Li2 = class {
  constructor(e10, t6) {
    this.core = e10, this.logger = t6, p3(this, "name", Mt3), p3(this, "version", Kt3), p3(this, "events", new import_events7.default()), p3(this, "pairings"), p3(this, "initialized", false), p3(this, "storagePrefix", B2), p3(this, "ignoredPayloadTypes", [Ft2]), p3(this, "registeredMethods", []), p3(this, "init", async () => {
      this.initialized || (await this.pairings.init(), await this.cleanup(), this.registerRelayerEvents(), this.registerExpirerEvents(), this.initialized = true, this.logger.trace("Initialized"));
    }), p3(this, "register", ({ methods: i8 }) => {
      this.isInitialized(), this.registeredMethods = [.../* @__PURE__ */ new Set([...this.registeredMethods, ...i8])];
    }), p3(this, "create", async (i8) => {
      this.isInitialized();
      const s8 = jc(), n11 = await this.core.crypto.setSymKey(s8), o10 = Ei(import_time4.FIVE_MINUTES), a5 = { protocol: xt3 }, c9 = { topic: n11, expiry: o10, relay: a5, active: false, methods: i8?.methods }, h8 = Wc({ protocol: this.core.protocol, version: this.core.version, topic: n11, symKey: s8, relay: a5, expiryTimestamp: o10, methods: i8?.methods });
      return this.events.emit(re2.create, c9), this.core.expirer.set(n11, o10), await this.pairings.set(n11, c9), await this.core.relayer.subscribe(n11, { transportType: i8?.transportType }), { topic: n11, uri: h8 };
    }), p3(this, "pair", async (i8) => {
      this.isInitialized();
      const s8 = this.core.eventClient.createEvent({ properties: { topic: i8?.uri, trace: [G3.pairing_started] } });
      this.isValidPair(i8, s8);
      const { topic: n11, symKey: o10, relay: a5, expiryTimestamp: c9, methods: h8 } = Gc(i8.uri);
      s8.props.properties.topic = n11, s8.addTrace(G3.pairing_uri_validation_success), s8.addTrace(G3.pairing_uri_not_expired);
      let l12;
      if (this.pairings.keys.includes(n11)) {
        if (l12 = this.pairings.get(n11), s8.addTrace(G3.existing_pairing), l12.active) throw s8.setError(Y2.active_pairing_already_exists), new Error(`Pairing already exists: ${n11}. Please try again with a new connection URI.`);
        s8.addTrace(G3.pairing_not_expired);
      }
      const d6 = c9 || Ei(import_time4.FIVE_MINUTES), g4 = { topic: n11, relay: a5, expiry: d6, active: false, methods: h8 };
      this.core.expirer.set(n11, d6), await this.pairings.set(n11, g4), s8.addTrace(G3.store_new_pairing), i8.activatePairing && await this.activate({ topic: n11 }), this.events.emit(re2.create, g4), s8.addTrace(G3.emit_inactive_pairing), this.core.crypto.keychain.has(n11) || await this.core.crypto.setSymKey(o10, n11), s8.addTrace(G3.subscribing_pairing_topic);
      try {
        await this.core.relayer.confirmOnlineStateOrThrow();
      } catch {
        s8.setError(Y2.no_internet_connection);
      }
      try {
        await this.core.relayer.subscribe(n11, { relay: a5 });
      } catch (_4) {
        throw s8.setError(Y2.subscribe_pairing_topic_failure), _4;
      }
      return s8.addTrace(G3.subscribe_pairing_topic_success), g4;
    }), p3(this, "activate", async ({ topic: i8 }) => {
      this.isInitialized();
      const s8 = Ei(import_time4.FIVE_MINUTES);
      this.core.expirer.set(i8, s8), await this.pairings.update(i8, { active: true, expiry: s8 });
    }), p3(this, "ping", async (i8) => {
      this.isInitialized(), await this.isValidPing(i8), this.logger.warn("ping() is deprecated and will be removed in the next major release.");
      const { topic: s8 } = i8;
      if (this.pairings.keys.includes(s8)) {
        const n11 = await this.sendRequest(s8, "wc_pairingPing", {}), { done: o10, resolve: a5, reject: c9 } = gi();
        this.events.once(xi("pairing_ping", n11), ({ error: h8 }) => {
          h8 ? c9(h8) : a5();
        }), await o10();
      }
    }), p3(this, "updateExpiry", async ({ topic: i8, expiry: s8 }) => {
      this.isInitialized(), await this.pairings.update(i8, { expiry: s8 });
    }), p3(this, "updateMetadata", async ({ topic: i8, metadata: s8 }) => {
      this.isInitialized(), await this.pairings.update(i8, { peerMetadata: s8 });
    }), p3(this, "getPairings", () => (this.isInitialized(), this.pairings.values)), p3(this, "disconnect", async (i8) => {
      this.isInitialized(), await this.isValidDisconnect(i8);
      const { topic: s8 } = i8;
      this.pairings.keys.includes(s8) && (await this.sendRequest(s8, "wc_pairingDelete", Nt2("USER_DISCONNECTED")), await this.deletePairing(s8));
    }), p3(this, "formatUriFromPairing", (i8) => {
      this.isInitialized();
      const { topic: s8, relay: n11, expiry: o10, methods: a5 } = i8, c9 = this.core.crypto.keychain.get(s8);
      return Wc({ protocol: this.core.protocol, version: this.core.version, topic: s8, symKey: c9, relay: n11, expiryTimestamp: o10, methods: a5 });
    }), p3(this, "sendRequest", async (i8, s8, n11) => {
      const o10 = formatJsonRpcRequest(s8, n11), a5 = await this.core.crypto.encode(i8, o10), c9 = se2[s8].req;
      return this.core.history.set(i8, o10), this.core.relayer.publish(i8, a5, c9), o10.id;
    }), p3(this, "sendResult", async (i8, s8, n11) => {
      const o10 = formatJsonRpcResult(i8, n11), a5 = await this.core.crypto.encode(s8, o10), c9 = (await this.core.history.get(s8, i8)).request.method, h8 = se2[c9].res;
      await this.core.relayer.publish(s8, a5, h8), await this.core.history.resolve(o10);
    }), p3(this, "sendError", async (i8, s8, n11) => {
      const o10 = formatJsonRpcError(i8, n11), a5 = await this.core.crypto.encode(s8, o10), c9 = (await this.core.history.get(s8, i8)).request.method, h8 = se2[c9] ? se2[c9].res : se2.unregistered_method.res;
      await this.core.relayer.publish(s8, a5, h8), await this.core.history.resolve(o10);
    }), p3(this, "deletePairing", async (i8, s8) => {
      await this.core.relayer.unsubscribe(i8), await Promise.all([this.pairings.delete(i8, Nt2("USER_DISCONNECTED")), this.core.crypto.deleteSymKey(i8), s8 ? Promise.resolve() : this.core.expirer.del(i8)]);
    }), p3(this, "cleanup", async () => {
      const i8 = this.pairings.getAll().filter((s8) => vi(s8.expiry));
      await Promise.all(i8.map((s8) => this.deletePairing(s8.topic)));
    }), p3(this, "onRelayEventRequest", async (i8) => {
      const { topic: s8, payload: n11 } = i8;
      switch (n11.method) {
        case "wc_pairingPing":
          return await this.onPairingPingRequest(s8, n11);
        case "wc_pairingDelete":
          return await this.onPairingDeleteRequest(s8, n11);
        default:
          return await this.onUnknownRpcMethodRequest(s8, n11);
      }
    }), p3(this, "onRelayEventResponse", async (i8) => {
      const { topic: s8, payload: n11 } = i8, o10 = (await this.core.history.get(s8, n11.id)).request.method;
      switch (o10) {
        case "wc_pairingPing":
          return this.onPairingPingResponse(s8, n11);
        default:
          return this.onUnknownRpcMethodResponse(o10);
      }
    }), p3(this, "onPairingPingRequest", async (i8, s8) => {
      const { id: n11 } = s8;
      try {
        this.isValidPing({ topic: i8 }), await this.sendResult(n11, i8, true), this.events.emit(re2.ping, { id: n11, topic: i8 });
      } catch (o10) {
        await this.sendError(n11, i8, o10), this.logger.error(o10);
      }
    }), p3(this, "onPairingPingResponse", (i8, s8) => {
      const { id: n11 } = s8;
      setTimeout(() => {
        isJsonRpcResult(s8) ? this.events.emit(xi("pairing_ping", n11), {}) : isJsonRpcError(s8) && this.events.emit(xi("pairing_ping", n11), { error: s8.error });
      }, 500);
    }), p3(this, "onPairingDeleteRequest", async (i8, s8) => {
      const { id: n11 } = s8;
      try {
        this.isValidDisconnect({ topic: i8 }), await this.deletePairing(i8), this.events.emit(re2.delete, { id: n11, topic: i8 });
      } catch (o10) {
        await this.sendError(n11, i8, o10), this.logger.error(o10);
      }
    }), p3(this, "onUnknownRpcMethodRequest", async (i8, s8) => {
      const { id: n11, method: o10 } = s8;
      try {
        if (this.registeredMethods.includes(o10)) return;
        const a5 = Nt2("WC_METHOD_UNSUPPORTED", o10);
        await this.sendError(n11, i8, a5), this.logger.error(a5);
      } catch (a5) {
        await this.sendError(n11, i8, a5), this.logger.error(a5);
      }
    }), p3(this, "onUnknownRpcMethodResponse", (i8) => {
      this.registeredMethods.includes(i8) || this.logger.error(Nt2("WC_METHOD_UNSUPPORTED", i8));
    }), p3(this, "isValidPair", (i8, s8) => {
      var n11;
      if (!ma(i8)) {
        const { message: a5 } = ht2("MISSING_OR_INVALID", `pair() params: ${i8}`);
        throw s8.setError(Y2.malformed_pairing_uri), new Error(a5);
      }
      if (!fa(i8.uri)) {
        const { message: a5 } = ht2("MISSING_OR_INVALID", `pair() uri: ${i8.uri}`);
        throw s8.setError(Y2.malformed_pairing_uri), new Error(a5);
      }
      const o10 = Gc(i8?.uri);
      if (!((n11 = o10?.relay) != null && n11.protocol)) {
        const { message: a5 } = ht2("MISSING_OR_INVALID", "pair() uri#relay-protocol");
        throw s8.setError(Y2.malformed_pairing_uri), new Error(a5);
      }
      if (!(o10 != null && o10.symKey)) {
        const { message: a5 } = ht2("MISSING_OR_INVALID", "pair() uri#symKey");
        throw s8.setError(Y2.malformed_pairing_uri), new Error(a5);
      }
      if (o10 != null && o10.expiryTimestamp && (0, import_time4.toMiliseconds)(o10?.expiryTimestamp) < Date.now()) {
        s8.setError(Y2.pairing_expired);
        const { message: a5 } = ht2("EXPIRED", "pair() URI has expired. Please try again with a new connection URI.");
        throw new Error(a5);
      }
    }), p3(this, "isValidPing", async (i8) => {
      if (!ma(i8)) {
        const { message: n11 } = ht2("MISSING_OR_INVALID", `ping() params: ${i8}`);
        throw new Error(n11);
      }
      const { topic: s8 } = i8;
      await this.isValidPairingTopic(s8);
    }), p3(this, "isValidDisconnect", async (i8) => {
      if (!ma(i8)) {
        const { message: n11 } = ht2("MISSING_OR_INVALID", `disconnect() params: ${i8}`);
        throw new Error(n11);
      }
      const { topic: s8 } = i8;
      await this.isValidPairingTopic(s8);
    }), p3(this, "isValidPairingTopic", async (i8) => {
      if (!nt2(i8, false)) {
        const { message: s8 } = ht2("MISSING_OR_INVALID", `pairing topic should be a string: ${i8}`);
        throw new Error(s8);
      }
      if (!this.pairings.keys.includes(i8)) {
        const { message: s8 } = ht2("NO_MATCHING_KEY", `pairing topic doesn't exist: ${i8}`);
        throw new Error(s8);
      }
      if (vi(this.pairings.get(i8).expiry)) {
        await this.deletePairing(i8);
        const { message: s8 } = ht2("EXPIRED", `pairing topic: ${i8}`);
        throw new Error(s8);
      }
    }), this.core = e10, this.logger = E2(t6, this.name), this.pairings = new zi2(this.core, this.logger, this.name, this.storagePrefix);
  }
  get context() {
    return y2(this.logger);
  }
  isInitialized() {
    if (!this.initialized) {
      const { message: e10 } = ht2("NOT_INITIALIZED", this.name);
      throw new Error(e10);
    }
  }
  registerRelayerEvents() {
    this.core.relayer.on(C3.message, async (e10) => {
      const { topic: t6, message: i8, transportType: s8 } = e10;
      if (this.pairings.keys.includes(t6) && s8 !== Q2.link_mode && !this.ignoredPayloadTypes.includes(this.core.crypto.getPayloadType(i8))) try {
        const n11 = await this.core.crypto.decode(t6, i8);
        isJsonRpcRequest(n11) ? (this.core.history.set(t6, n11), await this.onRelayEventRequest({ topic: t6, payload: n11 })) : isJsonRpcResponse(n11) && (await this.core.history.resolve(n11), await this.onRelayEventResponse({ topic: t6, payload: n11 }), this.core.history.delete(t6, n11.id)), await this.core.relayer.messages.ack(t6, i8);
      } catch (n11) {
        this.logger.error(n11);
      }
    });
  }
  registerExpirerEvents() {
    this.core.expirer.on(M3.expired, async (e10) => {
      const { topic: t6 } = bi(e10.target);
      t6 && this.pairings.keys.includes(t6) && (await this.deletePairing(t6, true), this.events.emit(re2.expire, { topic: t6 }));
    });
  }
};
var ko2 = Object.defineProperty;
var jo2 = (r6, e10, t6) => e10 in r6 ? ko2(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var O4 = (r6, e10, t6) => jo2(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var ki2 = class extends I2 {
  constructor(e10, t6) {
    super(e10, t6), this.core = e10, this.logger = t6, O4(this, "records", /* @__PURE__ */ new Map()), O4(this, "events", new import_events7.EventEmitter()), O4(this, "name", Bt3), O4(this, "version", Vt3), O4(this, "cached", []), O4(this, "initialized", false), O4(this, "storagePrefix", B2), O4(this, "init", async () => {
      this.initialized || (this.logger.trace("Initialized"), await this.restore(), this.cached.forEach((i8) => this.records.set(i8.id, i8)), this.cached = [], this.registerEventListeners(), this.initialized = true);
    }), O4(this, "set", (i8, s8, n11) => {
      if (this.isInitialized(), this.logger.debug("Setting JSON-RPC request history record"), this.logger.trace({ type: "method", method: "set", topic: i8, request: s8, chainId: n11 }), this.records.has(s8.id)) return;
      const o10 = { id: s8.id, topic: i8, request: { method: s8.method, params: s8.params || null }, chainId: n11, expiry: Ei(import_time4.THIRTY_DAYS) };
      this.records.set(o10.id, o10), this.persist(), this.events.emit(F2.created, o10);
    }), O4(this, "resolve", async (i8) => {
      if (this.isInitialized(), this.logger.debug("Updating JSON-RPC response history record"), this.logger.trace({ type: "method", method: "update", response: i8 }), !this.records.has(i8.id)) return;
      const s8 = await this.getRecord(i8.id);
      typeof s8.response > "u" && (s8.response = isJsonRpcError(i8) ? { error: i8.error } : { result: i8.result }, this.records.set(s8.id, s8), this.persist(), this.events.emit(F2.updated, s8));
    }), O4(this, "get", async (i8, s8) => (this.isInitialized(), this.logger.debug("Getting record"), this.logger.trace({ type: "method", method: "get", topic: i8, id: s8 }), await this.getRecord(s8))), O4(this, "delete", (i8, s8) => {
      this.isInitialized(), this.logger.debug("Deleting record"), this.logger.trace({ type: "method", method: "delete", id: s8 }), this.values.forEach((n11) => {
        if (n11.topic === i8) {
          if (typeof s8 < "u" && n11.id !== s8) return;
          this.records.delete(n11.id), this.events.emit(F2.deleted, n11);
        }
      }), this.persist();
    }), O4(this, "exists", async (i8, s8) => (this.isInitialized(), this.records.has(s8) ? (await this.getRecord(s8)).topic === i8 : false)), O4(this, "on", (i8, s8) => {
      this.events.on(i8, s8);
    }), O4(this, "once", (i8, s8) => {
      this.events.once(i8, s8);
    }), O4(this, "off", (i8, s8) => {
      this.events.off(i8, s8);
    }), O4(this, "removeListener", (i8, s8) => {
      this.events.removeListener(i8, s8);
    }), this.logger = E2(t6, this.name);
  }
  get context() {
    return y2(this.logger);
  }
  get storageKey() {
    return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
  }
  get size() {
    return this.records.size;
  }
  get keys() {
    return Array.from(this.records.keys());
  }
  get values() {
    return Array.from(this.records.values());
  }
  get pending() {
    const e10 = [];
    return this.values.forEach((t6) => {
      if (typeof t6.response < "u") return;
      const i8 = { topic: t6.topic, request: formatJsonRpcRequest(t6.request.method, t6.request.params, t6.id), chainId: t6.chainId };
      return e10.push(i8);
    }), e10;
  }
  async setJsonRpcRecords(e10) {
    await this.core.storage.setItem(this.storageKey, e10);
  }
  async getJsonRpcRecords() {
    return await this.core.storage.getItem(this.storageKey);
  }
  getRecord(e10) {
    this.isInitialized();
    const t6 = this.records.get(e10);
    if (!t6) {
      const { message: i8 } = ht2("NO_MATCHING_KEY", `${this.name}: ${e10}`);
      throw new Error(i8);
    }
    return t6;
  }
  async persist() {
    await this.setJsonRpcRecords(this.values), this.events.emit(F2.sync);
  }
  async restore() {
    try {
      const e10 = await this.getJsonRpcRecords();
      if (typeof e10 > "u" || !e10.length) return;
      if (this.records.size) {
        const { message: t6 } = ht2("RESTORE_WILL_OVERRIDE", this.name);
        throw this.logger.error(t6), new Error(t6);
      }
      this.cached = e10, this.logger.debug(`Successfully Restored records for ${this.name}`), this.logger.trace({ type: "method", method: "restore", records: this.values });
    } catch (e10) {
      this.logger.debug(`Failed to Restore records for ${this.name}`), this.logger.error(e10);
    }
  }
  registerEventListeners() {
    this.events.on(F2.created, (e10) => {
      const t6 = F2.created;
      this.logger.info(`Emitting ${t6}`), this.logger.debug({ type: "event", event: t6, record: e10 });
    }), this.events.on(F2.updated, (e10) => {
      const t6 = F2.updated;
      this.logger.info(`Emitting ${t6}`), this.logger.debug({ type: "event", event: t6, record: e10 });
    }), this.events.on(F2.deleted, (e10) => {
      const t6 = F2.deleted;
      this.logger.info(`Emitting ${t6}`), this.logger.debug({ type: "event", event: t6, record: e10 });
    }), this.core.heartbeat.on(r.pulse, () => {
      this.cleanup();
    });
  }
  cleanup() {
    try {
      this.isInitialized();
      let e10 = false;
      this.records.forEach((t6) => {
        (0, import_time4.toMiliseconds)(t6.expiry || 0) - Date.now() <= 0 && (this.logger.info(`Deleting expired history log: ${t6.id}`), this.records.delete(t6.id), this.events.emit(F2.deleted, t6, false), e10 = true);
      }), e10 && this.persist();
    } catch (e10) {
      this.logger.warn(e10);
    }
  }
  isInitialized() {
    if (!this.initialized) {
      const { message: e10 } = ht2("NOT_INITIALIZED", this.name);
      throw new Error(e10);
    }
  }
};
var Uo3 = Object.defineProperty;
var Fo2 = (r6, e10, t6) => e10 in r6 ? Uo3(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var A2 = (r6, e10, t6) => Fo2(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var ji2 = class extends S2 {
  constructor(e10, t6) {
    super(e10, t6), this.core = e10, this.logger = t6, A2(this, "expirations", /* @__PURE__ */ new Map()), A2(this, "events", new import_events7.EventEmitter()), A2(this, "name", qt3), A2(this, "version", Gt2), A2(this, "cached", []), A2(this, "initialized", false), A2(this, "storagePrefix", B2), A2(this, "init", async () => {
      this.initialized || (this.logger.trace("Initialized"), await this.restore(), this.cached.forEach((i8) => this.expirations.set(i8.target, i8)), this.cached = [], this.registerEventListeners(), this.initialized = true);
    }), A2(this, "has", (i8) => {
      try {
        const s8 = this.formatTarget(i8);
        return typeof this.getExpiration(s8) < "u";
      } catch {
        return false;
      }
    }), A2(this, "set", (i8, s8) => {
      this.isInitialized();
      const n11 = this.formatTarget(i8), o10 = { target: n11, expiry: s8 };
      this.expirations.set(n11, o10), this.checkExpiry(n11, o10), this.events.emit(M3.created, { target: n11, expiration: o10 });
    }), A2(this, "get", (i8) => {
      this.isInitialized();
      const s8 = this.formatTarget(i8);
      return this.getExpiration(s8);
    }), A2(this, "del", (i8) => {
      if (this.isInitialized(), this.has(i8)) {
        const s8 = this.formatTarget(i8), n11 = this.getExpiration(s8);
        this.expirations.delete(s8), this.events.emit(M3.deleted, { target: s8, expiration: n11 });
      }
    }), A2(this, "on", (i8, s8) => {
      this.events.on(i8, s8);
    }), A2(this, "once", (i8, s8) => {
      this.events.once(i8, s8);
    }), A2(this, "off", (i8, s8) => {
      this.events.off(i8, s8);
    }), A2(this, "removeListener", (i8, s8) => {
      this.events.removeListener(i8, s8);
    }), this.logger = E2(t6, this.name);
  }
  get context() {
    return y2(this.logger);
  }
  get storageKey() {
    return this.storagePrefix + this.version + this.core.customStoragePrefix + "//" + this.name;
  }
  get length() {
    return this.expirations.size;
  }
  get keys() {
    return Array.from(this.expirations.keys());
  }
  get values() {
    return Array.from(this.expirations.values());
  }
  formatTarget(e10) {
    if (typeof e10 == "string") return mi(e10);
    if (typeof e10 == "number") return wi(e10);
    const { message: t6 } = ht2("UNKNOWN_TYPE", `Target type: ${typeof e10}`);
    throw new Error(t6);
  }
  async setExpirations(e10) {
    await this.core.storage.setItem(this.storageKey, e10);
  }
  async getExpirations() {
    return await this.core.storage.getItem(this.storageKey);
  }
  async persist() {
    await this.setExpirations(this.values), this.events.emit(M3.sync);
  }
  async restore() {
    try {
      const e10 = await this.getExpirations();
      if (typeof e10 > "u" || !e10.length) return;
      if (this.expirations.size) {
        const { message: t6 } = ht2("RESTORE_WILL_OVERRIDE", this.name);
        throw this.logger.error(t6), new Error(t6);
      }
      this.cached = e10, this.logger.debug(`Successfully Restored expirations for ${this.name}`), this.logger.trace({ type: "method", method: "restore", expirations: this.values });
    } catch (e10) {
      this.logger.debug(`Failed to Restore expirations for ${this.name}`), this.logger.error(e10);
    }
  }
  getExpiration(e10) {
    const t6 = this.expirations.get(e10);
    if (!t6) {
      const { message: i8 } = ht2("NO_MATCHING_KEY", `${this.name}: ${e10}`);
      throw this.logger.warn(i8), new Error(i8);
    }
    return t6;
  }
  checkExpiry(e10, t6) {
    const { expiry: i8 } = t6;
    (0, import_time4.toMiliseconds)(i8) - Date.now() <= 0 && this.expire(e10, t6);
  }
  expire(e10, t6) {
    this.expirations.delete(e10), this.events.emit(M3.expired, { target: e10, expiration: t6 });
  }
  checkExpirations() {
    this.core.relayer.connected && this.expirations.forEach((e10, t6) => this.checkExpiry(t6, e10));
  }
  registerEventListeners() {
    this.core.heartbeat.on(r.pulse, () => this.checkExpirations()), this.events.on(M3.created, (e10) => {
      const t6 = M3.created;
      this.logger.info(`Emitting ${t6}`), this.logger.debug({ type: "event", event: t6, data: e10 }), this.persist();
    }), this.events.on(M3.expired, (e10) => {
      const t6 = M3.expired;
      this.logger.info(`Emitting ${t6}`), this.logger.debug({ type: "event", event: t6, data: e10 }), this.persist();
    }), this.events.on(M3.deleted, (e10) => {
      const t6 = M3.deleted;
      this.logger.info(`Emitting ${t6}`), this.logger.debug({ type: "event", event: t6, data: e10 }), this.persist();
    });
  }
  isInitialized() {
    if (!this.initialized) {
      const { message: e10 } = ht2("NOT_INITIALIZED", this.name);
      throw new Error(e10);
    }
  }
};
var Mo2 = Object.defineProperty;
var Ko2 = (r6, e10, t6) => e10 in r6 ? Mo2(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var w3 = (r6, e10, t6) => Ko2(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var Ui2 = class extends M {
  constructor(e10, t6, i8) {
    super(e10, t6, i8), this.core = e10, this.logger = t6, this.store = i8, w3(this, "name", Wt3), w3(this, "abortController"), w3(this, "isDevEnv"), w3(this, "verifyUrlV3", Yt3), w3(this, "storagePrefix", B2), w3(this, "version", Le2), w3(this, "publicKey"), w3(this, "fetchPromise"), w3(this, "init", async () => {
      var s8;
      this.isDevEnv || (this.publicKey = await this.store.getItem(this.storeKey), this.publicKey && (0, import_time4.toMiliseconds)((s8 = this.publicKey) == null ? void 0 : s8.expiresAt) < Date.now() && (this.logger.debug("verify v2 public key expired"), await this.removePublicKey()));
    }), w3(this, "register", async (s8) => {
      if (!Tt2() || this.isDevEnv) return;
      const n11 = window.location.origin, { id: o10, decryptedId: a5 } = s8, c9 = `${this.verifyUrlV3}/attestation?projectId=${this.core.projectId}&origin=${n11}&id=${o10}&decryptedId=${a5}`;
      try {
        const h8 = (0, import_window_getters2.getDocument)(), l12 = this.startAbortTimer(import_time4.ONE_SECOND * 5), d6 = await new Promise((g4, _4) => {
          const u4 = () => {
            window.removeEventListener("message", x5), h8.body.removeChild(b6), _4("attestation aborted");
          };
          this.abortController.signal.addEventListener("abort", u4);
          const b6 = h8.createElement("iframe");
          b6.src = c9, b6.style.display = "none", b6.addEventListener("error", u4, { signal: this.abortController.signal });
          const x5 = (I4) => {
            if (I4.data && typeof I4.data == "string") try {
              const D3 = JSON.parse(I4.data);
              if (D3.type === "verify_attestation") {
                if (sn(D3.attestation).payload.id !== o10) return;
                clearInterval(l12), h8.body.removeChild(b6), this.abortController.signal.removeEventListener("abort", u4), window.removeEventListener("message", x5), g4(D3.attestation === null ? "" : D3.attestation);
              }
            } catch (D3) {
              this.logger.warn(D3);
            }
          };
          h8.body.appendChild(b6), window.addEventListener("message", x5, { signal: this.abortController.signal });
        });
        return this.logger.debug("jwt attestation", d6), d6;
      } catch (h8) {
        this.logger.warn(h8);
      }
      return "";
    }), w3(this, "resolve", async (s8) => {
      if (this.isDevEnv) return "";
      const { attestationId: n11, hash: o10, encryptedId: a5 } = s8;
      if (n11 === "") {
        this.logger.debug("resolve: attestationId is empty, skipping");
        return;
      }
      if (n11) {
        if (sn(n11).payload.id !== a5) return;
        const h8 = await this.isValidJwtAttestation(n11);
        if (h8) {
          if (!h8.isVerified) {
            this.logger.warn("resolve: jwt attestation: origin url not verified");
            return;
          }
          return h8;
        }
      }
      if (!o10) return;
      const c9 = this.getVerifyUrl(s8?.verifyUrl);
      return this.fetchAttestation(o10, c9);
    }), w3(this, "fetchAttestation", async (s8, n11) => {
      this.logger.debug(`resolving attestation: ${s8} from url: ${n11}`);
      const o10 = this.startAbortTimer(import_time4.ONE_SECOND * 5), a5 = await fetch(`${n11}/attestation/${s8}?v2Supported=true`, { signal: this.abortController.signal });
      return clearTimeout(o10), a5.status === 200 ? await a5.json() : void 0;
    }), w3(this, "getVerifyUrl", (s8) => {
      let n11 = s8 || ue2;
      return Jt3.includes(n11) || (this.logger.info(`verify url: ${n11}, not included in trusted list, assigning default: ${ue2}`), n11 = ue2), n11;
    }), w3(this, "fetchPublicKey", async () => {
      try {
        this.logger.debug(`fetching public key from: ${this.verifyUrlV3}`);
        const s8 = this.startAbortTimer(import_time4.FIVE_SECONDS), n11 = await fetch(`${this.verifyUrlV3}/public-key`, { signal: this.abortController.signal });
        return clearTimeout(s8), await n11.json();
      } catch (s8) {
        this.logger.warn(s8);
      }
    }), w3(this, "persistPublicKey", async (s8) => {
      this.logger.debug("persisting public key to local storage", s8), await this.store.setItem(this.storeKey, s8), this.publicKey = s8;
    }), w3(this, "removePublicKey", async () => {
      this.logger.debug("removing verify v2 public key from storage"), await this.store.removeItem(this.storeKey), this.publicKey = void 0;
    }), w3(this, "isValidJwtAttestation", async (s8) => {
      const n11 = await this.getPublicKey();
      try {
        if (n11) return this.validateAttestation(s8, n11);
      } catch (a5) {
        this.logger.error(a5), this.logger.warn("error validating attestation");
      }
      const o10 = await this.fetchAndPersistPublicKey();
      try {
        if (o10) return this.validateAttestation(s8, o10);
      } catch (a5) {
        this.logger.error(a5), this.logger.warn("error validating attestation");
      }
    }), w3(this, "getPublicKey", async () => this.publicKey ? this.publicKey : await this.fetchAndPersistPublicKey()), w3(this, "fetchAndPersistPublicKey", async () => {
      if (this.fetchPromise) return await this.fetchPromise, this.publicKey;
      this.fetchPromise = new Promise(async (n11) => {
        const o10 = await this.fetchPublicKey();
        o10 && (await this.persistPublicKey(o10), n11(o10));
      });
      const s8 = await this.fetchPromise;
      return this.fetchPromise = void 0, s8;
    }), w3(this, "validateAttestation", (s8, n11) => {
      const o10 = zc(s8, n11.publicKey), a5 = { hasExpired: (0, import_time4.toMiliseconds)(o10.exp) < Date.now(), payload: o10 };
      if (a5.hasExpired) throw this.logger.warn("resolve: jwt attestation expired"), new Error("JWT attestation expired");
      return { origin: a5.payload.origin, isScam: a5.payload.isScam, isVerified: a5.payload.isVerified };
    }), this.logger = E2(t6, this.name), this.abortController = new AbortController(), this.isDevEnv = Ii(), this.init();
  }
  get storeKey() {
    return this.storagePrefix + this.version + this.core.customStoragePrefix + "//verify:public:key";
  }
  get context() {
    return y2(this.logger);
  }
  startAbortTimer(e10) {
    return this.abortController = new AbortController(), setTimeout(() => this.abortController.abort(), (0, import_time4.toMiliseconds)(e10));
  }
};
var Bo3 = Object.defineProperty;
var Vo2 = (r6, e10, t6) => e10 in r6 ? Bo3(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var Fi2 = (r6, e10, t6) => Vo2(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var Mi2 = class extends O3 {
  constructor(e10, t6) {
    super(e10, t6), this.projectId = e10, this.logger = t6, Fi2(this, "context", Xt3), Fi2(this, "registerDeviceToken", async (i8) => {
      const { clientId: s8, token: n11, notificationType: o10, enableEncrypted: a5 = false } = i8, c9 = `${Zt2}/${this.projectId}/clients`;
      await fetch(c9, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ client_id: s8, type: o10, token: n11, always_raw: a5 }) });
    }), this.logger = E2(t6, this.context);
  }
};
var qo2 = Object.defineProperty;
var Ki2 = Object.getOwnPropertySymbols;
var Go3 = Object.prototype.hasOwnProperty;
var Wo3 = Object.prototype.propertyIsEnumerable;
var Ze3 = (r6, e10, t6) => e10 in r6 ? qo2(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var be3 = (r6, e10) => {
  for (var t6 in e10 || (e10 = {})) Go3.call(e10, t6) && Ze3(r6, t6, e10[t6]);
  if (Ki2) for (var t6 of Ki2(e10)) Wo3.call(e10, t6) && Ze3(r6, t6, e10[t6]);
  return r6;
};
var E3 = (r6, e10, t6) => Ze3(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var Bi2 = class extends R {
  constructor(e10, t6, i8 = true) {
    super(e10, t6, i8), this.core = e10, this.logger = t6, E3(this, "context", ei2), E3(this, "storagePrefix", B2), E3(this, "storageVersion", Qt3), E3(this, "events", /* @__PURE__ */ new Map()), E3(this, "shouldPersist", false), E3(this, "init", async () => {
      if (!Ii()) try {
        const s8 = { eventId: Bi(), timestamp: Date.now(), domain: this.getAppDomain(), props: { event: "INIT", type: "", properties: { client_id: await this.core.crypto.getClientId(), user_agent: Mn2(this.core.relayer.protocol, this.core.relayer.version, _e3) } } };
        await this.sendEvent([s8]);
      } catch (s8) {
        this.logger.warn(s8);
      }
    }), E3(this, "createEvent", (s8) => {
      const { event: n11 = "ERROR", type: o10 = "", properties: { topic: a5, trace: c9 } } = s8, h8 = Bi(), l12 = this.core.projectId || "", d6 = Date.now(), g4 = be3({ eventId: h8, timestamp: d6, props: { event: n11, type: o10, properties: { topic: a5, trace: c9 } }, bundleId: l12, domain: this.getAppDomain() }, this.setMethods(h8));
      return this.telemetryEnabled && (this.events.set(h8, g4), this.shouldPersist = true), g4;
    }), E3(this, "getEvent", (s8) => {
      const { eventId: n11, topic: o10 } = s8;
      if (n11) return this.events.get(n11);
      const a5 = Array.from(this.events.values()).find((c9) => c9.props.properties.topic === o10);
      if (a5) return be3(be3({}, a5), this.setMethods(a5.eventId));
    }), E3(this, "deleteEvent", (s8) => {
      const { eventId: n11 } = s8;
      this.events.delete(n11), this.shouldPersist = true;
    }), E3(this, "setEventListeners", () => {
      this.core.heartbeat.on(r.pulse, async () => {
        this.shouldPersist && await this.persist(), this.events.forEach((s8) => {
          (0, import_time4.fromMiliseconds)(Date.now()) - (0, import_time4.fromMiliseconds)(s8.timestamp) > ti && (this.events.delete(s8.eventId), this.shouldPersist = true);
        });
      });
    }), E3(this, "setMethods", (s8) => ({ addTrace: (n11) => this.addTrace(s8, n11), setError: (n11) => this.setError(s8, n11) })), E3(this, "addTrace", (s8, n11) => {
      const o10 = this.events.get(s8);
      o10 && (o10.props.properties.trace.push(n11), this.events.set(s8, o10), this.shouldPersist = true);
    }), E3(this, "setError", (s8, n11) => {
      const o10 = this.events.get(s8);
      o10 && (o10.props.type = n11, o10.timestamp = Date.now(), this.events.set(s8, o10), this.shouldPersist = true);
    }), E3(this, "persist", async () => {
      await this.core.storage.setItem(this.storageKey, Array.from(this.events.values())), this.shouldPersist = false;
    }), E3(this, "restore", async () => {
      try {
        const s8 = await this.core.storage.getItem(this.storageKey) || [];
        if (!s8.length) return;
        s8.forEach((n11) => {
          this.events.set(n11.eventId, be3(be3({}, n11), this.setMethods(n11.eventId)));
        });
      } catch (s8) {
        this.logger.warn(s8);
      }
    }), E3(this, "submit", async () => {
      if (!this.telemetryEnabled || this.events.size === 0) return;
      const s8 = [];
      for (const [n11, o10] of this.events) o10.props.type && s8.push(o10);
      if (s8.length !== 0) try {
        if ((await this.sendEvent(s8)).ok) for (const n11 of s8) this.events.delete(n11.eventId), this.shouldPersist = true;
      } catch (n11) {
        this.logger.warn(n11);
      }
    }), E3(this, "sendEvent", async (s8) => {
      const n11 = this.getAppDomain() ? "" : "&sp=desktop";
      return await fetch(`${ii}?projectId=${this.core.projectId}&st=events_sdk&sv=js-${_e3}${n11}`, { method: "POST", body: JSON.stringify(s8) });
    }), E3(this, "getAppDomain", () => Pn2().url), this.logger = E2(t6, this.context), this.telemetryEnabled = i8, i8 ? this.restore().then(async () => {
      await this.submit(), this.setEventListeners();
    }) : this.persist();
  }
  get storageKey() {
    return this.storagePrefix + this.storageVersion + this.core.customStoragePrefix + "//" + this.context;
  }
};
var Ho2 = Object.defineProperty;
var Vi2 = Object.getOwnPropertySymbols;
var Yo3 = Object.prototype.hasOwnProperty;
var Jo3 = Object.prototype.propertyIsEnumerable;
var Qe3 = (r6, e10, t6) => e10 in r6 ? Ho2(r6, e10, { enumerable: true, configurable: true, writable: true, value: t6 }) : r6[e10] = t6;
var qi2 = (r6, e10) => {
  for (var t6 in e10 || (e10 = {})) Yo3.call(e10, t6) && Qe3(r6, t6, e10[t6]);
  if (Vi2) for (var t6 of Vi2(e10)) Jo3.call(e10, t6) && Qe3(r6, t6, e10[t6]);
  return r6;
};
var v4 = (r6, e10, t6) => Qe3(r6, typeof e10 != "symbol" ? e10 + "" : e10, t6);
var Te2 = class _Te extends h3 {
  constructor(e10) {
    var t6;
    super(e10), v4(this, "protocol", ze3), v4(this, "version", Le2), v4(this, "name", he3), v4(this, "relayUrl"), v4(this, "projectId"), v4(this, "customStoragePrefix"), v4(this, "events", new import_events7.EventEmitter()), v4(this, "logger"), v4(this, "heartbeat"), v4(this, "relayer"), v4(this, "crypto"), v4(this, "storage"), v4(this, "history"), v4(this, "expirer"), v4(this, "pairing"), v4(this, "verify"), v4(this, "echoClient"), v4(this, "linkModeSupportedApps"), v4(this, "eventClient"), v4(this, "initialized", false), v4(this, "logChunkController"), v4(this, "on", (a5, c9) => this.events.on(a5, c9)), v4(this, "once", (a5, c9) => this.events.once(a5, c9)), v4(this, "off", (a5, c9) => this.events.off(a5, c9)), v4(this, "removeListener", (a5, c9) => this.events.removeListener(a5, c9)), v4(this, "dispatchEnvelope", ({ topic: a5, message: c9, sessionExists: h8 }) => {
      if (!a5 || !c9) return;
      const l12 = { topic: a5, message: c9, publishedAt: Date.now(), transportType: Q2.link_mode };
      this.relayer.onLinkMessageEvent(l12, { sessionExists: h8 });
    });
    const i8 = this.getGlobalCore(e10?.customStoragePrefix);
    if (i8) try {
      return this.customStoragePrefix = i8.customStoragePrefix, this.logger = i8.logger, this.heartbeat = i8.heartbeat, this.crypto = i8.crypto, this.history = i8.history, this.expirer = i8.expirer, this.storage = i8.storage, this.relayer = i8.relayer, this.pairing = i8.pairing, this.verify = i8.verify, this.echoClient = i8.echoClient, this.linkModeSupportedApps = i8.linkModeSupportedApps, this.eventClient = i8.eventClient, this.initialized = i8.initialized, this.logChunkController = i8.logChunkController, i8;
    } catch (a5) {
      console.warn("Failed to copy global core", a5);
    }
    this.projectId = e10?.projectId, this.relayUrl = e10?.relayUrl || Ue2, this.customStoragePrefix = e10 != null && e10.customStoragePrefix ? `:${e10.customStoragePrefix}` : "";
    const s8 = k2({ level: typeof e10?.logger == "string" && e10.logger ? e10.logger : Et3.logger, name: he3 }), { logger: n11, chunkLoggerController: o10 } = A({ opts: s8, maxSizeInBytes: e10?.maxLogBlobSizeInBytes, loggerOverride: e10?.logger });
    this.logChunkController = o10, (t6 = this.logChunkController) != null && t6.downloadLogsBlobInBrowser && (window.downloadLogsBlobInBrowser = async () => {
      var a5, c9;
      (a5 = this.logChunkController) != null && a5.downloadLogsBlobInBrowser && ((c9 = this.logChunkController) == null || c9.downloadLogsBlobInBrowser({ clientId: await this.crypto.getClientId() }));
    }), this.logger = E2(n11, this.name), this.heartbeat = new i(), this.crypto = new vi2(this, this.logger, e10?.keychain), this.history = new ki2(this, this.logger), this.expirer = new ji2(this, this.logger), this.storage = e10 != null && e10.storage ? e10.storage : new h(qi2(qi2({}, It3), e10?.storageOptions)), this.relayer = new Si2({ core: this, logger: this.logger, relayUrl: this.relayUrl, projectId: this.projectId }), this.pairing = new Li2(this, this.logger), this.verify = new Ui2(this, this.logger, this.storage), this.echoClient = new Mi2(this.projectId || "", this.logger), this.linkModeSupportedApps = [], this.eventClient = new Bi2(this, this.logger, e10?.telemetryEnabled), this.setGlobalCore(this);
  }
  static async init(e10) {
    const t6 = new _Te(e10);
    await t6.initialize();
    const i8 = await t6.crypto.getClientId();
    return await t6.storage.setItem(jt3, i8), t6;
  }
  get context() {
    return y2(this.logger);
  }
  async start() {
    this.initialized || await this.initialize();
  }
  async getLogsBlob() {
    var e10;
    return (e10 = this.logChunkController) == null ? void 0 : e10.logsToBlob({ clientId: await this.crypto.getClientId() });
  }
  async addLinkModeSupportedApp(e10) {
    this.linkModeSupportedApps.includes(e10) || (this.linkModeSupportedApps.push(e10), await this.storage.setItem(Fe2, this.linkModeSupportedApps));
  }
  async initialize() {
    this.logger.trace("Initialized");
    try {
      await this.crypto.init(), await this.history.init(), await this.expirer.init(), await this.relayer.init(), await this.heartbeat.init(), await this.pairing.init(), this.linkModeSupportedApps = await this.storage.getItem(Fe2) || [], this.initialized = true, this.logger.info("Core Initialization Success");
    } catch (e10) {
      throw this.logger.warn(`Core Initialization Failure at epoch ${Date.now()}`, e10), this.logger.error(e10.message), e10;
    }
  }
  getGlobalCore(e10 = "") {
    try {
      if (this.isGlobalCoreDisabled()) return;
      const t6 = `_walletConnectCore_${e10}`, i8 = `${t6}_count`;
      return globalThis[i8] = (globalThis[i8] || 0) + 1, globalThis[i8] > 1 && console.warn(`WalletConnect Core is already initialized. This is probably a mistake and can lead to unexpected behavior. Init() was called ${globalThis[i8]} times.`), globalThis[t6];
    } catch (t6) {
      console.warn("Failed to get global WalletConnect core", t6);
      return;
    }
  }
  setGlobalCore(e10) {
    var t6;
    try {
      if (this.isGlobalCoreDisabled()) return;
      const i8 = `_walletConnectCore_${((t6 = e10.opts) == null ? void 0 : t6.customStoragePrefix) || ""}`;
      globalThis[i8] = e10;
    } catch (i8) {
      console.warn("Failed to set global WalletConnect core", i8);
    }
  }
  isGlobalCoreDisabled() {
    try {
      return typeof process < "u" && process.env.DISABLE_GLOBAL_CORE === "true";
    } catch {
      return true;
    }
  }
};
var Xo2 = Te2;

// node_modules/@walletconnect/sign-client/dist/index.es.js
var import_time5 = __toESM(require_cjs());
var import_events8 = __toESM(require_events());
var De3 = "wc";
var Le3 = 2;
var ke4 = "client";
var we3 = `${De3}@${Le3}:${ke4}:`;
var me3 = { name: ke4, logger: "error", controller: false, relayUrl: "wss://relay.walletconnect.org" };
var Me4 = "WALLETCONNECT_DEEPLINK_CHOICE";
var pt2 = "proposal";
var $e3 = "Proposal expired";
var ht3 = "session";
var J3 = import_time5.SEVEN_DAYS;
var dt3 = "engine";
var N10 = { wc_sessionPropose: { req: { ttl: import_time5.FIVE_MINUTES, prompt: true, tag: 1100 }, res: { ttl: import_time5.FIVE_MINUTES, prompt: false, tag: 1101 }, reject: { ttl: import_time5.FIVE_MINUTES, prompt: false, tag: 1120 }, autoReject: { ttl: import_time5.FIVE_MINUTES, prompt: false, tag: 1121 } }, wc_sessionSettle: { req: { ttl: import_time5.FIVE_MINUTES, prompt: false, tag: 1102 }, res: { ttl: import_time5.FIVE_MINUTES, prompt: false, tag: 1103 } }, wc_sessionUpdate: { req: { ttl: import_time5.ONE_DAY, prompt: false, tag: 1104 }, res: { ttl: import_time5.ONE_DAY, prompt: false, tag: 1105 } }, wc_sessionExtend: { req: { ttl: import_time5.ONE_DAY, prompt: false, tag: 1106 }, res: { ttl: import_time5.ONE_DAY, prompt: false, tag: 1107 } }, wc_sessionRequest: { req: { ttl: import_time5.FIVE_MINUTES, prompt: true, tag: 1108 }, res: { ttl: import_time5.FIVE_MINUTES, prompt: false, tag: 1109 } }, wc_sessionEvent: { req: { ttl: import_time5.FIVE_MINUTES, prompt: true, tag: 1110 }, res: { ttl: import_time5.FIVE_MINUTES, prompt: false, tag: 1111 } }, wc_sessionDelete: { req: { ttl: import_time5.ONE_DAY, prompt: false, tag: 1112 }, res: { ttl: import_time5.ONE_DAY, prompt: false, tag: 1113 } }, wc_sessionPing: { req: { ttl: import_time5.ONE_DAY, prompt: false, tag: 1114 }, res: { ttl: import_time5.ONE_DAY, prompt: false, tag: 1115 } }, wc_sessionAuthenticate: { req: { ttl: import_time5.ONE_HOUR, prompt: true, tag: 1116 }, res: { ttl: import_time5.ONE_HOUR, prompt: false, tag: 1117 }, reject: { ttl: import_time5.FIVE_MINUTES, prompt: false, tag: 1118 }, autoReject: { ttl: import_time5.FIVE_MINUTES, prompt: false, tag: 1119 } } };
var _e4 = { min: import_time5.FIVE_MINUTES, max: import_time5.SEVEN_DAYS };
var $2 = { idle: "IDLE", active: "ACTIVE" };
var Ke4 = { eth_sendTransaction: { key: "" }, eth_sendRawTransaction: { key: "" }, wallet_sendCalls: { key: "" }, solana_signTransaction: { key: "signature" }, solana_signAllTransactions: { key: "transactions" }, solana_signAndSendTransaction: { key: "signature" } };
var ut3 = "request";
var gt3 = ["wc_sessionPropose", "wc_sessionRequest", "wc_authRequest", "wc_sessionAuthenticate"];
var yt3 = "wc";
var wt3 = "auth";
var mt2 = "authKeys";
var _t3 = "pairingTopics";
var Et4 = "requests";
var ae2 = `${yt3}@${1.5}:${wt3}:`;
var ce2 = `${ae2}:PUB_KEY`;
var vs2 = Object.defineProperty;
var Is2 = Object.defineProperties;
var Ts2 = Object.getOwnPropertyDescriptors;
var ft3 = Object.getOwnPropertySymbols;
var qs3 = Object.prototype.hasOwnProperty;
var Ps2 = Object.prototype.propertyIsEnumerable;
var Ue3 = (S6, n11, e10) => n11 in S6 ? vs2(S6, n11, { enumerable: true, configurable: true, writable: true, value: e10 }) : S6[n11] = e10;
var v5 = (S6, n11) => {
  for (var e10 in n11 || (n11 = {})) qs3.call(n11, e10) && Ue3(S6, e10, n11[e10]);
  if (ft3) for (var e10 of ft3(n11)) Ps2.call(n11, e10) && Ue3(S6, e10, n11[e10]);
  return S6;
};
var b4 = (S6, n11) => Is2(S6, Ts2(n11));
var c5 = (S6, n11, e10) => Ue3(S6, typeof n11 != "symbol" ? n11 + "" : n11, e10);
var Ns2 = class extends V {
  constructor(n11) {
    super(n11), c5(this, "name", dt3), c5(this, "events", new import_events8.default()), c5(this, "initialized", false), c5(this, "requestQueue", { state: $2.idle, queue: [] }), c5(this, "sessionRequestQueue", { state: $2.idle, queue: [] }), c5(this, "requestQueueDelay", import_time5.ONE_SECOND), c5(this, "expectedPairingMethodMap", /* @__PURE__ */ new Map()), c5(this, "recentlyDeletedMap", /* @__PURE__ */ new Map()), c5(this, "recentlyDeletedLimit", 200), c5(this, "relayMessageCache", []), c5(this, "pendingSessions", /* @__PURE__ */ new Map()), c5(this, "init", async () => {
      this.initialized || (await this.cleanup(), this.registerRelayerEvents(), this.registerExpirerEvents(), this.registerPairingEvents(), await this.registerLinkModeListeners(), this.client.core.pairing.register({ methods: Object.keys(N10) }), this.initialized = true, setTimeout(async () => {
        await this.processPendingMessageEvents(), this.sessionRequestQueue.queue = this.getPendingSessionRequests(), this.processSessionRequestQueue();
      }, (0, import_time5.toMiliseconds)(this.requestQueueDelay)));
    }), c5(this, "connect", async (e10) => {
      this.isInitialized(), await this.confirmOnlineStateOrThrow();
      const t6 = b4(v5({}, e10), { requiredNamespaces: e10.requiredNamespaces || {}, optionalNamespaces: e10.optionalNamespaces || {} });
      await this.isValidConnect(t6), t6.optionalNamespaces = aa(t6.requiredNamespaces, t6.optionalNamespaces), t6.requiredNamespaces = {};
      const { pairingTopic: s8, requiredNamespaces: i8, optionalNamespaces: r6, sessionProperties: o10, scopedProperties: a5, relays: l12 } = t6;
      let p5 = s8, h8, u4 = false;
      try {
        if (p5) {
          const T4 = this.client.core.pairing.pairings.get(p5);
          this.client.logger.warn("connect() with existing pairing topic is deprecated and will be removed in the next major release."), u4 = T4.active;
        }
      } catch (T4) {
        throw this.client.logger.error(`connect() -> pairing.get(${p5}) failed`), T4;
      }
      if (!p5 || !u4) {
        const { topic: T4, uri: K4 } = await this.client.core.pairing.create();
        p5 = T4, h8 = K4;
      }
      if (!p5) {
        const { message: T4 } = ht2("NO_MATCHING_KEY", `connect() pairing topic: ${p5}`);
        throw new Error(T4);
      }
      const d6 = await this.client.core.crypto.generateKeyPair(), w5 = N10.wc_sessionPropose.req.ttl || import_time5.FIVE_MINUTES, m4 = Ei(w5), f6 = b4(v5(v5({ requiredNamespaces: i8, optionalNamespaces: r6, relays: l12 ?? [{ protocol: xt3 }], proposer: { publicKey: d6, metadata: this.client.metadata }, expiryTimestamp: m4, pairingTopic: p5 }, o10 && { sessionProperties: o10 }), a5 && { scopedProperties: a5 }), { id: payloadId() }), _4 = xi("session_connect", f6.id), { reject: g4, resolve: A4, done: D3 } = gi(w5, $e3), I4 = ({ id: T4 }) => {
        T4 === f6.id && (this.client.events.off("proposal_expire", I4), this.pendingSessions.delete(f6.id), this.events.emit(_4, { error: { message: $e3, code: 0 } }));
      };
      return this.client.events.on("proposal_expire", I4), this.events.once(_4, ({ error: T4, session: K4 }) => {
        this.client.events.off("proposal_expire", I4), T4 ? g4(T4) : K4 && A4(K4);
      }), await this.sendRequest({ topic: p5, method: "wc_sessionPropose", params: f6, throwOnFailedPublish: true, clientRpcId: f6.id }), await this.setProposal(f6.id, f6), { uri: h8, approval: D3 };
    }), c5(this, "pair", async (e10) => {
      this.isInitialized(), await this.confirmOnlineStateOrThrow();
      try {
        return await this.client.core.pairing.pair(e10);
      } catch (t6) {
        throw this.client.logger.error("pair() failed"), t6;
      }
    }), c5(this, "approve", async (e10) => {
      var t6, s8, i8;
      const r6 = this.client.core.eventClient.createEvent({ properties: { topic: (t6 = e10?.id) == null ? void 0 : t6.toString(), trace: [er3.session_approve_started] } });
      try {
        this.isInitialized(), await this.confirmOnlineStateOrThrow();
      } catch (q2) {
        throw r6.setError(tr3.no_internet_connection), q2;
      }
      try {
        await this.isValidProposalId(e10?.id);
      } catch (q2) {
        throw this.client.logger.error(`approve() -> proposal.get(${e10?.id}) failed`), r6.setError(tr3.proposal_not_found), q2;
      }
      try {
        await this.isValidApprove(e10);
      } catch (q2) {
        throw this.client.logger.error("approve() -> isValidApprove() failed"), r6.setError(tr3.session_approve_namespace_validation_failure), q2;
      }
      const { id: o10, relayProtocol: a5, namespaces: l12, sessionProperties: p5, scopedProperties: h8, sessionConfig: u4 } = e10, d6 = this.client.proposal.get(o10);
      this.client.core.eventClient.deleteEvent({ eventId: r6.eventId });
      const { pairingTopic: w5, proposer: m4, requiredNamespaces: f6, optionalNamespaces: _4 } = d6;
      let g4 = (s8 = this.client.core.eventClient) == null ? void 0 : s8.getEvent({ topic: w5 });
      g4 || (g4 = (i8 = this.client.core.eventClient) == null ? void 0 : i8.createEvent({ type: er3.session_approve_started, properties: { topic: w5, trace: [er3.session_approve_started, er3.session_namespaces_validation_success] } }));
      const A4 = await this.client.core.crypto.generateKeyPair(), D3 = m4.publicKey, I4 = await this.client.core.crypto.generateSharedKey(A4, D3), T4 = v5(v5(v5({ relay: { protocol: a5 ?? "irn" }, namespaces: l12, controller: { publicKey: A4, metadata: this.client.metadata }, expiry: Ei(J3) }, p5 && { sessionProperties: p5 }), h8 && { scopedProperties: h8 }), u4 && { sessionConfig: u4 }), K4 = Q2.relay;
      g4.addTrace(er3.subscribing_session_topic);
      try {
        await this.client.core.relayer.subscribe(I4, { transportType: K4 });
      } catch (q2) {
        throw g4.setError(tr3.subscribe_session_topic_failure), q2;
      }
      g4.addTrace(er3.subscribe_session_topic_success);
      const fe3 = b4(v5({}, T4), { topic: I4, requiredNamespaces: f6, optionalNamespaces: _4, pairingTopic: w5, acknowledged: false, self: T4.controller, peer: { publicKey: m4.publicKey, metadata: m4.metadata }, controller: A4, transportType: Q2.relay });
      await this.client.session.set(I4, fe3), g4.addTrace(er3.store_session);
      try {
        g4.addTrace(er3.publishing_session_settle), await this.sendRequest({ topic: I4, method: "wc_sessionSettle", params: T4, throwOnFailedPublish: true }).catch((q2) => {
          throw g4?.setError(tr3.session_settle_publish_failure), q2;
        }), g4.addTrace(er3.session_settle_publish_success), g4.addTrace(er3.publishing_session_approve), await this.sendResult({ id: o10, topic: w5, result: { relay: { protocol: a5 ?? "irn" }, responderPublicKey: A4 }, throwOnFailedPublish: true }).catch((q2) => {
          throw g4?.setError(tr3.session_approve_publish_failure), q2;
        }), g4.addTrace(er3.session_approve_publish_success);
      } catch (q2) {
        throw this.client.logger.error(q2), this.client.session.delete(I4, Nt2("USER_DISCONNECTED")), await this.client.core.relayer.unsubscribe(I4), q2;
      }
      return this.client.core.eventClient.deleteEvent({ eventId: g4.eventId }), await this.client.core.pairing.updateMetadata({ topic: w5, metadata: m4.metadata }), await this.client.proposal.delete(o10, Nt2("USER_DISCONNECTED")), await this.client.core.pairing.activate({ topic: w5 }), await this.setExpiry(I4, Ei(J3)), { topic: I4, acknowledged: () => Promise.resolve(this.client.session.get(I4)) };
    }), c5(this, "reject", async (e10) => {
      this.isInitialized(), await this.confirmOnlineStateOrThrow();
      try {
        await this.isValidReject(e10);
      } catch (r6) {
        throw this.client.logger.error("reject() -> isValidReject() failed"), r6;
      }
      const { id: t6, reason: s8 } = e10;
      let i8;
      try {
        i8 = this.client.proposal.get(t6).pairingTopic;
      } catch (r6) {
        throw this.client.logger.error(`reject() -> proposal.get(${t6}) failed`), r6;
      }
      i8 && (await this.sendError({ id: t6, topic: i8, error: s8, rpcOpts: N10.wc_sessionPropose.reject }), await this.client.proposal.delete(t6, Nt2("USER_DISCONNECTED")));
    }), c5(this, "update", async (e10) => {
      this.isInitialized(), await this.confirmOnlineStateOrThrow();
      try {
        await this.isValidUpdate(e10);
      } catch (h8) {
        throw this.client.logger.error("update() -> isValidUpdate() failed"), h8;
      }
      const { topic: t6, namespaces: s8 } = e10, { done: i8, resolve: r6, reject: o10 } = gi(), a5 = payloadId(), l12 = getBigIntRpcId().toString(), p5 = this.client.session.get(t6).namespaces;
      return this.events.once(xi("session_update", a5), ({ error: h8 }) => {
        h8 ? o10(h8) : r6();
      }), await this.client.session.update(t6, { namespaces: s8 }), await this.sendRequest({ topic: t6, method: "wc_sessionUpdate", params: { namespaces: s8 }, throwOnFailedPublish: true, clientRpcId: a5, relayRpcId: l12 }).catch((h8) => {
        this.client.logger.error(h8), this.client.session.update(t6, { namespaces: p5 }), o10(h8);
      }), { acknowledged: i8 };
    }), c5(this, "extend", async (e10) => {
      this.isInitialized(), await this.confirmOnlineStateOrThrow();
      try {
        await this.isValidExtend(e10);
      } catch (a5) {
        throw this.client.logger.error("extend() -> isValidExtend() failed"), a5;
      }
      const { topic: t6 } = e10, s8 = payloadId(), { done: i8, resolve: r6, reject: o10 } = gi();
      return this.events.once(xi("session_extend", s8), ({ error: a5 }) => {
        a5 ? o10(a5) : r6();
      }), await this.setExpiry(t6, Ei(J3)), this.sendRequest({ topic: t6, method: "wc_sessionExtend", params: {}, clientRpcId: s8, throwOnFailedPublish: true }).catch((a5) => {
        o10(a5);
      }), { acknowledged: i8 };
    }), c5(this, "request", async (e10) => {
      this.isInitialized();
      try {
        await this.isValidRequest(e10);
      } catch (_4) {
        throw this.client.logger.error("request() -> isValidRequest() failed"), _4;
      }
      const { chainId: t6, request: s8, topic: i8, expiry: r6 = N10.wc_sessionRequest.req.ttl } = e10, o10 = this.client.session.get(i8);
      o10?.transportType === Q2.relay && await this.confirmOnlineStateOrThrow();
      const a5 = payloadId(), l12 = getBigIntRpcId().toString(), { done: p5, resolve: h8, reject: u4 } = gi(r6, "Request expired. Please try again.");
      this.events.once(xi("session_request", a5), ({ error: _4, result: g4 }) => {
        _4 ? u4(_4) : h8(g4);
      });
      const d6 = "wc_sessionRequest", w5 = this.getAppLinkIfEnabled(o10.peer.metadata, o10.transportType);
      if (w5) return await this.sendRequest({ clientRpcId: a5, relayRpcId: l12, topic: i8, method: d6, params: { request: b4(v5({}, s8), { expiryTimestamp: Ei(r6) }), chainId: t6 }, expiry: r6, throwOnFailedPublish: true, appLink: w5 }).catch((_4) => u4(_4)), this.client.events.emit("session_request_sent", { topic: i8, request: s8, chainId: t6, id: a5 }), await p5();
      const m4 = { request: b4(v5({}, s8), { expiryTimestamp: Ei(r6) }), chainId: t6 }, f6 = this.shouldSetTVF(d6, m4);
      return await Promise.all([new Promise(async (_4) => {
        await this.sendRequest(v5({ clientRpcId: a5, relayRpcId: l12, topic: i8, method: d6, params: m4, expiry: r6, throwOnFailedPublish: true }, f6 && { tvf: this.getTVFParams(a5, m4) })).catch((g4) => u4(g4)), this.client.events.emit("session_request_sent", { topic: i8, request: s8, chainId: t6, id: a5 }), _4();
      }), new Promise(async (_4) => {
        var g4;
        if (!((g4 = o10.sessionConfig) != null && g4.disableDeepLink)) {
          const A4 = await Oi(this.client.core.storage, Me4);
          await Si({ id: a5, topic: i8, wcDeepLink: A4 });
        }
        _4();
      }), p5()]).then((_4) => _4[2]);
    }), c5(this, "respond", async (e10) => {
      this.isInitialized(), await this.isValidRespond(e10);
      const { topic: t6, response: s8 } = e10, { id: i8 } = s8, r6 = this.client.session.get(t6);
      r6.transportType === Q2.relay && await this.confirmOnlineStateOrThrow();
      const o10 = this.getAppLinkIfEnabled(r6.peer.metadata, r6.transportType);
      isJsonRpcResult(s8) ? await this.sendResult({ id: i8, topic: t6, result: s8.result, throwOnFailedPublish: true, appLink: o10 }) : isJsonRpcError(s8) && await this.sendError({ id: i8, topic: t6, error: s8.error, appLink: o10 }), this.cleanupAfterResponse(e10);
    }), c5(this, "ping", async (e10) => {
      this.isInitialized(), await this.confirmOnlineStateOrThrow();
      try {
        await this.isValidPing(e10);
      } catch (s8) {
        throw this.client.logger.error("ping() -> isValidPing() failed"), s8;
      }
      const { topic: t6 } = e10;
      if (this.client.session.keys.includes(t6)) {
        const s8 = payloadId(), i8 = getBigIntRpcId().toString(), { done: r6, resolve: o10, reject: a5 } = gi();
        this.events.once(xi("session_ping", s8), ({ error: l12 }) => {
          l12 ? a5(l12) : o10();
        }), await Promise.all([this.sendRequest({ topic: t6, method: "wc_sessionPing", params: {}, throwOnFailedPublish: true, clientRpcId: s8, relayRpcId: i8 }), r6()]);
      } else this.client.core.pairing.pairings.keys.includes(t6) && (this.client.logger.warn("ping() on pairing topic is deprecated and will be removed in the next major release."), await this.client.core.pairing.ping({ topic: t6 }));
    }), c5(this, "emit", async (e10) => {
      this.isInitialized(), await this.confirmOnlineStateOrThrow(), await this.isValidEmit(e10);
      const { topic: t6, event: s8, chainId: i8 } = e10, r6 = getBigIntRpcId().toString(), o10 = payloadId();
      await this.sendRequest({ topic: t6, method: "wc_sessionEvent", params: { event: s8, chainId: i8 }, throwOnFailedPublish: true, relayRpcId: r6, clientRpcId: o10 });
    }), c5(this, "disconnect", async (e10) => {
      this.isInitialized(), await this.confirmOnlineStateOrThrow(), await this.isValidDisconnect(e10);
      const { topic: t6 } = e10;
      if (this.client.session.keys.includes(t6)) await this.sendRequest({ topic: t6, method: "wc_sessionDelete", params: Nt2("USER_DISCONNECTED"), throwOnFailedPublish: true }), await this.deleteSession({ topic: t6, emitEvent: false });
      else if (this.client.core.pairing.pairings.keys.includes(t6)) await this.client.core.pairing.disconnect({ topic: t6 });
      else {
        const { message: s8 } = ht2("MISMATCHED_TOPIC", `Session or pairing topic not found: ${t6}`);
        throw new Error(s8);
      }
    }), c5(this, "find", (e10) => (this.isInitialized(), this.client.session.getAll().filter((t6) => ua(t6, e10)))), c5(this, "getPendingSessionRequests", () => this.client.pendingRequest.getAll()), c5(this, "authenticate", async (e10, t6) => {
      var s8;
      this.isInitialized(), this.isValidAuthenticate(e10);
      const i8 = t6 && this.client.core.linkModeSupportedApps.includes(t6) && ((s8 = this.client.metadata.redirect) == null ? void 0 : s8.linkMode), r6 = i8 ? Q2.link_mode : Q2.relay;
      r6 === Q2.relay && await this.confirmOnlineStateOrThrow();
      const { chains: o10, statement: a5 = "", uri: l12, domain: p5, nonce: h8, type: u4, exp: d6, nbf: w5, methods: m4 = [], expiry: f6 } = e10, _4 = [...e10.resources || []], { topic: g4, uri: A4 } = await this.client.core.pairing.create({ methods: ["wc_sessionAuthenticate"], transportType: r6 });
      this.client.logger.info({ message: "Generated new pairing", pairing: { topic: g4, uri: A4 } });
      const D3 = await this.client.core.crypto.generateKeyPair(), I4 = Pc(D3);
      if (await Promise.all([this.client.auth.authKeys.set(ce2, { responseTopic: I4, publicKey: D3 }), this.client.auth.pairingTopics.set(I4, { topic: I4, pairingTopic: g4 })]), await this.client.core.relayer.subscribe(I4, { transportType: r6 }), this.client.logger.info(`sending request to new pairing topic: ${g4}`), m4.length > 0) {
        const { namespace: x5 } = Ne2(o10[0]);
        let L4 = fs(x5, "request", m4);
        pe2(_4) && (L4 = ls(L4, _4.pop())), _4.push(L4);
      }
      const T4 = f6 && f6 > N10.wc_sessionAuthenticate.req.ttl ? f6 : N10.wc_sessionAuthenticate.req.ttl, K4 = { authPayload: { type: u4 ?? "caip122", chains: o10, statement: a5, aud: l12, domain: p5, version: "1", nonce: h8, iat: (/* @__PURE__ */ new Date()).toISOString(), exp: d6, nbf: w5, resources: _4 }, requester: { publicKey: D3, metadata: this.client.metadata }, expiryTimestamp: Ei(T4) }, fe3 = { eip155: { chains: o10, methods: [.../* @__PURE__ */ new Set(["personal_sign", ...m4])], events: ["chainChanged", "accountsChanged"] } }, q2 = { requiredNamespaces: {}, optionalNamespaces: fe3, relays: [{ protocol: "irn" }], pairingTopic: g4, proposer: { publicKey: D3, metadata: this.client.metadata }, expiryTimestamp: Ei(N10.wc_sessionPropose.req.ttl), id: payloadId() }, { done: Rt4, resolve: je4, reject: Se4 } = gi(T4, "Request expired"), te3 = payloadId(), le4 = xi("session_connect", q2.id), Re2 = xi("session_request", te3), pe4 = async ({ error: x5, session: L4 }) => {
        this.events.off(Re2, ve3), x5 ? Se4(x5) : L4 && je4({ session: L4 });
      }, ve3 = async (x5) => {
        var L4, Fe3, Qe4;
        if (await this.deletePendingAuthRequest(te3, { message: "fulfilled", code: 0 }), x5.error) {
          const ie3 = Nt2("WC_METHOD_UNSUPPORTED", "wc_sessionAuthenticate");
          return x5.error.code === ie3.code ? void 0 : (this.events.off(le4, pe4), Se4(x5.error.message));
        }
        await this.deleteProposal(q2.id), this.events.off(le4, pe4);
        const { cacaos: He4, responder: Q3 } = x5.result, Te3 = [], ze4 = [];
        for (const ie3 of He4) {
          await is({ cacao: ie3, projectId: this.client.core.projectId }) || (this.client.logger.error(ie3, "Signature verification failed"), Se4(Nt2("SESSION_SETTLEMENT_FAILED", "Signature verification failed")));
          const { p: qe4 } = ie3, Pe4 = pe2(qe4.resources), Ye4 = [dr2(qe4.iss)], vt2 = De2(qe4.iss);
          if (Pe4) {
            const Ne3 = ds(Pe4), It4 = hs(Pe4);
            Te3.push(...Ne3), Ye4.push(...It4);
          }
          for (const Ne3 of Ye4) ze4.push(`${Ne3}:${vt2}`);
        }
        const se3 = await this.client.core.crypto.generateSharedKey(D3, Q3.publicKey);
        let he4;
        Te3.length > 0 && (he4 = { topic: se3, acknowledged: true, self: { publicKey: D3, metadata: this.client.metadata }, peer: Q3, controller: Q3.publicKey, expiry: Ei(J3), requiredNamespaces: {}, optionalNamespaces: {}, relay: { protocol: "irn" }, pairingTopic: g4, namespaces: ca([...new Set(Te3)], [...new Set(ze4)]), transportType: r6 }, await this.client.core.relayer.subscribe(se3, { transportType: r6 }), await this.client.session.set(se3, he4), g4 && await this.client.core.pairing.updateMetadata({ topic: g4, metadata: Q3.metadata }), he4 = this.client.session.get(se3)), (L4 = this.client.metadata.redirect) != null && L4.linkMode && (Fe3 = Q3.metadata.redirect) != null && Fe3.linkMode && (Qe4 = Q3.metadata.redirect) != null && Qe4.universal && t6 && (this.client.core.addLinkModeSupportedApp(Q3.metadata.redirect.universal), this.client.session.update(se3, { transportType: Q2.link_mode })), je4({ auths: He4, session: he4 });
      };
      this.events.once(le4, pe4), this.events.once(Re2, ve3);
      let Ie4;
      try {
        if (i8) {
          const x5 = formatJsonRpcRequest("wc_sessionAuthenticate", K4, te3);
          this.client.core.history.set(g4, x5);
          const L4 = await this.client.core.crypto.encode("", x5, { type: re, encoding: xe2 });
          Ie4 = Xc(t6, g4, L4);
        } else await Promise.all([this.sendRequest({ topic: g4, method: "wc_sessionAuthenticate", params: K4, expiry: e10.expiry, throwOnFailedPublish: true, clientRpcId: te3 }), this.sendRequest({ topic: g4, method: "wc_sessionPropose", params: q2, expiry: N10.wc_sessionPropose.req.ttl, throwOnFailedPublish: true, clientRpcId: q2.id })]);
      } catch (x5) {
        throw this.events.off(le4, pe4), this.events.off(Re2, ve3), x5;
      }
      return await this.setProposal(q2.id, q2), await this.setAuthRequest(te3, { request: b4(v5({}, K4), { verifyContext: {} }), pairingTopic: g4, transportType: r6 }), { uri: Ie4 ?? A4, response: Rt4 };
    }), c5(this, "approveSessionAuthenticate", async (e10) => {
      const { id: t6, auths: s8 } = e10, i8 = this.client.core.eventClient.createEvent({ properties: { topic: t6.toString(), trace: [ir3.authenticated_session_approve_started] } });
      try {
        this.isInitialized();
      } catch (f6) {
        throw i8.setError(sr3.no_internet_connection), f6;
      }
      const r6 = this.getPendingAuthRequest(t6);
      if (!r6) throw i8.setError(sr3.authenticated_session_pending_request_not_found), new Error(`Could not find pending auth request with id ${t6}`);
      const o10 = r6.transportType || Q2.relay;
      o10 === Q2.relay && await this.confirmOnlineStateOrThrow();
      const a5 = r6.requester.publicKey, l12 = await this.client.core.crypto.generateKeyPair(), p5 = Pc(a5), h8 = { type: Ft2, receiverPublicKey: a5, senderPublicKey: l12 }, u4 = [], d6 = [];
      for (const f6 of s8) {
        if (!await is({ cacao: f6, projectId: this.client.core.projectId })) {
          i8.setError(sr3.invalid_cacao);
          const I4 = Nt2("SESSION_SETTLEMENT_FAILED", "Signature verification failed");
          throw await this.sendError({ id: t6, topic: p5, error: I4, encodeOpts: h8 }), new Error(I4.message);
        }
        i8.addTrace(ir3.cacaos_verified);
        const { p: _4 } = f6, g4 = pe2(_4.resources), A4 = [dr2(_4.iss)], D3 = De2(_4.iss);
        if (g4) {
          const I4 = ds(g4), T4 = hs(g4);
          u4.push(...I4), A4.push(...T4);
        }
        for (const I4 of A4) d6.push(`${I4}:${D3}`);
      }
      const w5 = await this.client.core.crypto.generateSharedKey(l12, a5);
      i8.addTrace(ir3.create_authenticated_session_topic);
      let m4;
      if (u4?.length > 0) {
        m4 = { topic: w5, acknowledged: true, self: { publicKey: l12, metadata: this.client.metadata }, peer: { publicKey: a5, metadata: r6.requester.metadata }, controller: a5, expiry: Ei(J3), authentication: s8, requiredNamespaces: {}, optionalNamespaces: {}, relay: { protocol: "irn" }, pairingTopic: r6.pairingTopic, namespaces: ca([...new Set(u4)], [...new Set(d6)]), transportType: o10 }, i8.addTrace(ir3.subscribing_authenticated_session_topic);
        try {
          await this.client.core.relayer.subscribe(w5, { transportType: o10 });
        } catch (f6) {
          throw i8.setError(sr3.subscribe_authenticated_session_topic_failure), f6;
        }
        i8.addTrace(ir3.subscribe_authenticated_session_topic_success), await this.client.session.set(w5, m4), i8.addTrace(ir3.store_authenticated_session), await this.client.core.pairing.updateMetadata({ topic: r6.pairingTopic, metadata: r6.requester.metadata });
      }
      i8.addTrace(ir3.publishing_authenticated_session_approve);
      try {
        await this.sendResult({ topic: p5, id: t6, result: { cacaos: s8, responder: { publicKey: l12, metadata: this.client.metadata } }, encodeOpts: h8, throwOnFailedPublish: true, appLink: this.getAppLinkIfEnabled(r6.requester.metadata, o10) });
      } catch (f6) {
        throw i8.setError(sr3.authenticated_session_approve_publish_failure), f6;
      }
      return await this.client.auth.requests.delete(t6, { message: "fulfilled", code: 0 }), await this.client.core.pairing.activate({ topic: r6.pairingTopic }), this.client.core.eventClient.deleteEvent({ eventId: i8.eventId }), { session: m4 };
    }), c5(this, "rejectSessionAuthenticate", async (e10) => {
      this.isInitialized();
      const { id: t6, reason: s8 } = e10, i8 = this.getPendingAuthRequest(t6);
      if (!i8) throw new Error(`Could not find pending auth request with id ${t6}`);
      i8.transportType === Q2.relay && await this.confirmOnlineStateOrThrow();
      const r6 = i8.requester.publicKey, o10 = await this.client.core.crypto.generateKeyPair(), a5 = Pc(r6), l12 = { type: Ft2, receiverPublicKey: r6, senderPublicKey: o10 };
      await this.sendError({ id: t6, topic: a5, error: s8, encodeOpts: l12, rpcOpts: N10.wc_sessionAuthenticate.reject, appLink: this.getAppLinkIfEnabled(i8.requester.metadata, i8.transportType) }), await this.client.auth.requests.delete(t6, { message: "rejected", code: 0 }), await this.client.proposal.delete(t6, Nt2("USER_DISCONNECTED"));
    }), c5(this, "formatAuthMessage", (e10) => {
      this.isInitialized();
      const { request: t6, iss: s8 } = e10;
      return hr2(t6, s8);
    }), c5(this, "processRelayMessageCache", () => {
      setTimeout(async () => {
        if (this.relayMessageCache.length !== 0) for (; this.relayMessageCache.length > 0; ) try {
          const e10 = this.relayMessageCache.shift();
          e10 && await this.onRelayMessage(e10);
        } catch (e10) {
          this.client.logger.error(e10);
        }
      }, 50);
    }), c5(this, "cleanupDuplicatePairings", async (e10) => {
      if (e10.pairingTopic) try {
        const t6 = this.client.core.pairing.pairings.get(e10.pairingTopic), s8 = this.client.core.pairing.pairings.getAll().filter((i8) => {
          var r6, o10;
          return ((r6 = i8.peerMetadata) == null ? void 0 : r6.url) && ((o10 = i8.peerMetadata) == null ? void 0 : o10.url) === e10.peer.metadata.url && i8.topic && i8.topic !== t6.topic;
        });
        if (s8.length === 0) return;
        this.client.logger.info(`Cleaning up ${s8.length} duplicate pairing(s)`), await Promise.all(s8.map((i8) => this.client.core.pairing.disconnect({ topic: i8.topic }))), this.client.logger.info("Duplicate pairings clean up finished");
      } catch (t6) {
        this.client.logger.error(t6);
      }
    }), c5(this, "deleteSession", async (e10) => {
      var t6;
      const { topic: s8, expirerHasDeleted: i8 = false, emitEvent: r6 = true, id: o10 = 0 } = e10, { self: a5 } = this.client.session.get(s8);
      await this.client.core.relayer.unsubscribe(s8), await this.client.session.delete(s8, Nt2("USER_DISCONNECTED")), this.addToRecentlyDeleted(s8, "session"), this.client.core.crypto.keychain.has(a5.publicKey) && await this.client.core.crypto.deleteKeyPair(a5.publicKey), this.client.core.crypto.keychain.has(s8) && await this.client.core.crypto.deleteSymKey(s8), i8 || this.client.core.expirer.del(s8), this.client.core.storage.removeItem(Me4).catch((l12) => this.client.logger.warn(l12)), this.getPendingSessionRequests().forEach((l12) => {
        l12.topic === s8 && this.deletePendingSessionRequest(l12.id, Nt2("USER_DISCONNECTED"));
      }), s8 === ((t6 = this.sessionRequestQueue.queue[0]) == null ? void 0 : t6.topic) && (this.sessionRequestQueue.state = $2.idle), r6 && this.client.events.emit("session_delete", { id: o10, topic: s8 });
    }), c5(this, "deleteProposal", async (e10, t6) => {
      if (t6) try {
        const s8 = this.client.proposal.get(e10), i8 = this.client.core.eventClient.getEvent({ topic: s8.pairingTopic });
        i8?.setError(tr3.proposal_expired);
      } catch {
      }
      await Promise.all([this.client.proposal.delete(e10, Nt2("USER_DISCONNECTED")), t6 ? Promise.resolve() : this.client.core.expirer.del(e10)]), this.addToRecentlyDeleted(e10, "proposal");
    }), c5(this, "deletePendingSessionRequest", async (e10, t6, s8 = false) => {
      await Promise.all([this.client.pendingRequest.delete(e10, t6), s8 ? Promise.resolve() : this.client.core.expirer.del(e10)]), this.addToRecentlyDeleted(e10, "request"), this.sessionRequestQueue.queue = this.sessionRequestQueue.queue.filter((i8) => i8.id !== e10), s8 && (this.sessionRequestQueue.state = $2.idle, this.client.events.emit("session_request_expire", { id: e10 }));
    }), c5(this, "deletePendingAuthRequest", async (e10, t6, s8 = false) => {
      await Promise.all([this.client.auth.requests.delete(e10, t6), s8 ? Promise.resolve() : this.client.core.expirer.del(e10)]);
    }), c5(this, "setExpiry", async (e10, t6) => {
      this.client.session.keys.includes(e10) && (this.client.core.expirer.set(e10, t6), await this.client.session.update(e10, { expiry: t6 }));
    }), c5(this, "setProposal", async (e10, t6) => {
      this.client.core.expirer.set(e10, Ei(N10.wc_sessionPropose.req.ttl)), await this.client.proposal.set(e10, t6);
    }), c5(this, "setAuthRequest", async (e10, t6) => {
      const { request: s8, pairingTopic: i8, transportType: r6 = Q2.relay } = t6;
      this.client.core.expirer.set(e10, s8.expiryTimestamp), await this.client.auth.requests.set(e10, { authPayload: s8.authPayload, requester: s8.requester, expiryTimestamp: s8.expiryTimestamp, id: e10, pairingTopic: i8, verifyContext: s8.verifyContext, transportType: r6 });
    }), c5(this, "setPendingSessionRequest", async (e10) => {
      const { id: t6, topic: s8, params: i8, verifyContext: r6 } = e10, o10 = i8.request.expiryTimestamp || Ei(N10.wc_sessionRequest.req.ttl);
      this.client.core.expirer.set(t6, o10), await this.client.pendingRequest.set(t6, { id: t6, topic: s8, params: i8, verifyContext: r6 });
    }), c5(this, "sendRequest", async (e10) => {
      const { topic: t6, method: s8, params: i8, expiry: r6, relayRpcId: o10, clientRpcId: a5, throwOnFailedPublish: l12, appLink: p5, tvf: h8 } = e10, u4 = formatJsonRpcRequest(s8, i8, a5);
      let d6;
      const w5 = !!p5;
      try {
        const _4 = w5 ? xe2 : qt2;
        d6 = await this.client.core.crypto.encode(t6, u4, { encoding: _4 });
      } catch (_4) {
        throw await this.cleanup(), this.client.logger.error(`sendRequest() -> core.crypto.encode() for topic ${t6} failed`), _4;
      }
      let m4;
      if (gt3.includes(s8)) {
        const _4 = kc(JSON.stringify(u4)), g4 = kc(d6);
        m4 = await this.client.core.verify.register({ id: g4, decryptedId: _4 });
      }
      const f6 = N10[s8].req;
      if (f6.attestation = m4, r6 && (f6.ttl = r6), o10 && (f6.id = o10), this.client.core.history.set(t6, u4), w5) {
        const _4 = Xc(p5, t6, d6);
        await global.Linking.openURL(_4, this.client.name);
      } else {
        const _4 = N10[s8].req;
        r6 && (_4.ttl = r6), o10 && (_4.id = o10), _4.tvf = b4(v5({}, h8), { correlationId: u4.id }), l12 ? (_4.internal = b4(v5({}, _4.internal), { throwOnFailedPublish: true }), await this.client.core.relayer.publish(t6, d6, _4)) : this.client.core.relayer.publish(t6, d6, _4).catch((g4) => this.client.logger.error(g4));
      }
      return u4.id;
    }), c5(this, "sendResult", async (e10) => {
      const { id: t6, topic: s8, result: i8, throwOnFailedPublish: r6, encodeOpts: o10, appLink: a5 } = e10, l12 = formatJsonRpcResult(t6, i8);
      let p5;
      const h8 = a5 && typeof (global == null ? void 0 : global.Linking) < "u";
      try {
        const w5 = h8 ? xe2 : qt2;
        p5 = await this.client.core.crypto.encode(s8, l12, b4(v5({}, o10 || {}), { encoding: w5 }));
      } catch (w5) {
        throw await this.cleanup(), this.client.logger.error(`sendResult() -> core.crypto.encode() for topic ${s8} failed`), w5;
      }
      let u4, d6;
      try {
        u4 = await this.client.core.history.get(s8, t6);
        const w5 = u4.request;
        try {
          this.shouldSetTVF(w5.method, w5.params) && (d6 = this.getTVFParams(t6, w5.params, i8));
        } catch (m4) {
          this.client.logger.warn("sendResult() -> getTVFParams() failed", m4);
        }
      } catch (w5) {
        throw this.client.logger.error(`sendResult() -> history.get(${s8}, ${t6}) failed`), w5;
      }
      if (h8) {
        const w5 = Xc(a5, s8, p5);
        await global.Linking.openURL(w5, this.client.name);
      } else {
        const w5 = u4.request.method, m4 = N10[w5].res;
        m4.tvf = b4(v5({}, d6), { correlationId: t6 }), r6 ? (m4.internal = b4(v5({}, m4.internal), { throwOnFailedPublish: true }), await this.client.core.relayer.publish(s8, p5, m4)) : this.client.core.relayer.publish(s8, p5, m4).catch((f6) => this.client.logger.error(f6));
      }
      await this.client.core.history.resolve(l12);
    }), c5(this, "sendError", async (e10) => {
      const { id: t6, topic: s8, error: i8, encodeOpts: r6, rpcOpts: o10, appLink: a5 } = e10, l12 = formatJsonRpcError(t6, i8);
      let p5;
      const h8 = a5 && typeof (global == null ? void 0 : global.Linking) < "u";
      try {
        const d6 = h8 ? xe2 : qt2;
        p5 = await this.client.core.crypto.encode(s8, l12, b4(v5({}, r6 || {}), { encoding: d6 }));
      } catch (d6) {
        throw await this.cleanup(), this.client.logger.error(`sendError() -> core.crypto.encode() for topic ${s8} failed`), d6;
      }
      let u4;
      try {
        u4 = await this.client.core.history.get(s8, t6);
      } catch (d6) {
        throw this.client.logger.error(`sendError() -> history.get(${s8}, ${t6}) failed`), d6;
      }
      if (h8) {
        const d6 = Xc(a5, s8, p5);
        await global.Linking.openURL(d6, this.client.name);
      } else {
        const d6 = u4.request.method, w5 = o10 || N10[d6].res;
        this.client.core.relayer.publish(s8, p5, w5);
      }
      await this.client.core.history.resolve(l12);
    }), c5(this, "cleanup", async () => {
      const e10 = [], t6 = [];
      this.client.session.getAll().forEach((s8) => {
        let i8 = false;
        vi(s8.expiry) && (i8 = true), this.client.core.crypto.keychain.has(s8.topic) || (i8 = true), i8 && e10.push(s8.topic);
      }), this.client.proposal.getAll().forEach((s8) => {
        vi(s8.expiryTimestamp) && t6.push(s8.id);
      }), await Promise.all([...e10.map((s8) => this.deleteSession({ topic: s8 })), ...t6.map((s8) => this.deleteProposal(s8))]);
    }), c5(this, "onProviderMessageEvent", async (e10) => {
      !this.initialized || this.relayMessageCache.length > 0 ? this.relayMessageCache.push(e10) : await this.onRelayMessage(e10);
    }), c5(this, "onRelayEventRequest", async (e10) => {
      this.requestQueue.queue.push(e10), await this.processRequestsQueue();
    }), c5(this, "processRequestsQueue", async () => {
      if (this.requestQueue.state === $2.active) {
        this.client.logger.info("Request queue already active, skipping...");
        return;
      }
      for (this.client.logger.info(`Request queue starting with ${this.requestQueue.queue.length} requests`); this.requestQueue.queue.length > 0; ) {
        this.requestQueue.state = $2.active;
        const e10 = this.requestQueue.queue.shift();
        if (e10) try {
          await this.processRequest(e10);
        } catch (t6) {
          this.client.logger.warn(t6);
        }
      }
      this.requestQueue.state = $2.idle;
    }), c5(this, "processRequest", async (e10) => {
      const { topic: t6, payload: s8, attestation: i8, transportType: r6, encryptedId: o10 } = e10, a5 = s8.method;
      if (!this.shouldIgnorePairingRequest({ topic: t6, requestMethod: a5 })) switch (a5) {
        case "wc_sessionPropose":
          return await this.onSessionProposeRequest({ topic: t6, payload: s8, attestation: i8, encryptedId: o10 });
        case "wc_sessionSettle":
          return await this.onSessionSettleRequest(t6, s8);
        case "wc_sessionUpdate":
          return await this.onSessionUpdateRequest(t6, s8);
        case "wc_sessionExtend":
          return await this.onSessionExtendRequest(t6, s8);
        case "wc_sessionPing":
          return await this.onSessionPingRequest(t6, s8);
        case "wc_sessionDelete":
          return await this.onSessionDeleteRequest(t6, s8);
        case "wc_sessionRequest":
          return await this.onSessionRequest({ topic: t6, payload: s8, attestation: i8, encryptedId: o10, transportType: r6 });
        case "wc_sessionEvent":
          return await this.onSessionEventRequest(t6, s8);
        case "wc_sessionAuthenticate":
          return await this.onSessionAuthenticateRequest({ topic: t6, payload: s8, attestation: i8, encryptedId: o10, transportType: r6 });
        default:
          return this.client.logger.info(`Unsupported request method ${a5}`);
      }
    }), c5(this, "onRelayEventResponse", async (e10) => {
      const { topic: t6, payload: s8, transportType: i8 } = e10, r6 = (await this.client.core.history.get(t6, s8.id)).request.method;
      switch (r6) {
        case "wc_sessionPropose":
          return this.onSessionProposeResponse(t6, s8, i8);
        case "wc_sessionSettle":
          return this.onSessionSettleResponse(t6, s8);
        case "wc_sessionUpdate":
          return this.onSessionUpdateResponse(t6, s8);
        case "wc_sessionExtend":
          return this.onSessionExtendResponse(t6, s8);
        case "wc_sessionPing":
          return this.onSessionPingResponse(t6, s8);
        case "wc_sessionRequest":
          return this.onSessionRequestResponse(t6, s8);
        case "wc_sessionAuthenticate":
          return this.onSessionAuthenticateResponse(t6, s8);
        default:
          return this.client.logger.info(`Unsupported response method ${r6}`);
      }
    }), c5(this, "onRelayEventUnknownPayload", (e10) => {
      const { topic: t6 } = e10, { message: s8 } = ht2("MISSING_OR_INVALID", `Decoded payload on topic ${t6} is not identifiable as a JSON-RPC request or a response.`);
      throw new Error(s8);
    }), c5(this, "shouldIgnorePairingRequest", (e10) => {
      const { topic: t6, requestMethod: s8 } = e10, i8 = this.expectedPairingMethodMap.get(t6);
      return !i8 || i8.includes(s8) ? false : !!(i8.includes("wc_sessionAuthenticate") && this.client.events.listenerCount("session_authenticate") > 0);
    }), c5(this, "onSessionProposeRequest", async (e10) => {
      const { topic: t6, payload: s8, attestation: i8, encryptedId: r6 } = e10, { params: o10, id: a5 } = s8;
      try {
        const l12 = this.client.core.eventClient.getEvent({ topic: t6 });
        this.client.events.listenerCount("session_proposal") === 0 && (console.warn("No listener for session_proposal event"), l12?.setError(Y2.proposal_listener_not_found)), this.isValidConnect(v5({}, s8.params));
        const p5 = o10.expiryTimestamp || Ei(N10.wc_sessionPropose.req.ttl), h8 = v5({ id: a5, pairingTopic: t6, expiryTimestamp: p5 }, o10);
        await this.setProposal(a5, h8);
        const u4 = await this.getVerifyContext({ attestationId: i8, hash: kc(JSON.stringify(s8)), encryptedId: r6, metadata: h8.proposer.metadata });
        l12?.addTrace(G3.emit_session_proposal), this.client.events.emit("session_proposal", { id: a5, params: h8, verifyContext: u4 });
      } catch (l12) {
        await this.sendError({ id: a5, topic: t6, error: l12, rpcOpts: N10.wc_sessionPropose.autoReject }), this.client.logger.error(l12);
      }
    }), c5(this, "onSessionProposeResponse", async (e10, t6, s8) => {
      const { id: i8 } = t6;
      if (isJsonRpcResult(t6)) {
        const { result: r6 } = t6;
        this.client.logger.trace({ type: "method", method: "onSessionProposeResponse", result: r6 });
        const o10 = this.client.proposal.get(i8);
        this.client.logger.trace({ type: "method", method: "onSessionProposeResponse", proposal: o10 });
        const a5 = o10.proposer.publicKey;
        this.client.logger.trace({ type: "method", method: "onSessionProposeResponse", selfPublicKey: a5 });
        const l12 = r6.responderPublicKey;
        this.client.logger.trace({ type: "method", method: "onSessionProposeResponse", peerPublicKey: l12 });
        const p5 = await this.client.core.crypto.generateSharedKey(a5, l12);
        this.pendingSessions.set(i8, { sessionTopic: p5, pairingTopic: e10, proposalId: i8, publicKey: a5 });
        const h8 = await this.client.core.relayer.subscribe(p5, { transportType: s8 });
        this.client.logger.trace({ type: "method", method: "onSessionProposeResponse", subscriptionId: h8 }), await this.client.core.pairing.activate({ topic: e10 });
      } else if (isJsonRpcError(t6)) {
        await this.client.proposal.delete(i8, Nt2("USER_DISCONNECTED"));
        const r6 = xi("session_connect", i8);
        if (this.events.listenerCount(r6) === 0) throw new Error(`emitting ${r6} without any listeners, 954`);
        this.events.emit(r6, { error: t6.error });
      }
    }), c5(this, "onSessionSettleRequest", async (e10, t6) => {
      const { id: s8, params: i8 } = t6;
      try {
        this.isValidSessionSettleRequest(i8);
        const { relay: r6, controller: o10, expiry: a5, namespaces: l12, sessionProperties: p5, scopedProperties: h8, sessionConfig: u4 } = t6.params, d6 = [...this.pendingSessions.values()].find((f6) => f6.sessionTopic === e10);
        if (!d6) return this.client.logger.error(`Pending session not found for topic ${e10}`);
        const w5 = this.client.proposal.get(d6.proposalId), m4 = b4(v5(v5(v5({ topic: e10, relay: r6, expiry: a5, namespaces: l12, acknowledged: true, pairingTopic: d6.pairingTopic, requiredNamespaces: w5.requiredNamespaces, optionalNamespaces: w5.optionalNamespaces, controller: o10.publicKey, self: { publicKey: d6.publicKey, metadata: this.client.metadata }, peer: { publicKey: o10.publicKey, metadata: o10.metadata } }, p5 && { sessionProperties: p5 }), h8 && { scopedProperties: h8 }), u4 && { sessionConfig: u4 }), { transportType: Q2.relay });
        await this.client.session.set(m4.topic, m4), await this.setExpiry(m4.topic, m4.expiry), await this.client.core.pairing.updateMetadata({ topic: d6.pairingTopic, metadata: m4.peer.metadata }), this.client.events.emit("session_connect", { session: m4 }), this.events.emit(xi("session_connect", d6.proposalId), { session: m4 }), this.pendingSessions.delete(d6.proposalId), this.deleteProposal(d6.proposalId, false), this.cleanupDuplicatePairings(m4), await this.sendResult({ id: t6.id, topic: e10, result: true, throwOnFailedPublish: true });
      } catch (r6) {
        await this.sendError({ id: s8, topic: e10, error: r6 }), this.client.logger.error(r6);
      }
    }), c5(this, "onSessionSettleResponse", async (e10, t6) => {
      const { id: s8 } = t6;
      isJsonRpcResult(t6) ? (await this.client.session.update(e10, { acknowledged: true }), this.events.emit(xi("session_approve", s8), {})) : isJsonRpcError(t6) && (await this.client.session.delete(e10, Nt2("USER_DISCONNECTED")), this.events.emit(xi("session_approve", s8), { error: t6.error }));
    }), c5(this, "onSessionUpdateRequest", async (e10, t6) => {
      const { params: s8, id: i8 } = t6;
      try {
        const r6 = `${e10}_session_update`, o10 = Ra.get(r6);
        if (o10 && this.isRequestOutOfSync(o10, i8)) {
          this.client.logger.warn(`Discarding out of sync request - ${i8}`), this.sendError({ id: i8, topic: e10, error: Nt2("INVALID_UPDATE_REQUEST") });
          return;
        }
        this.isValidUpdate(v5({ topic: e10 }, s8));
        try {
          Ra.set(r6, i8), await this.client.session.update(e10, { namespaces: s8.namespaces }), await this.sendResult({ id: i8, topic: e10, result: true, throwOnFailedPublish: true });
        } catch (a5) {
          throw Ra.delete(r6), a5;
        }
        this.client.events.emit("session_update", { id: i8, topic: e10, params: s8 });
      } catch (r6) {
        await this.sendError({ id: i8, topic: e10, error: r6 }), this.client.logger.error(r6);
      }
    }), c5(this, "isRequestOutOfSync", (e10, t6) => t6.toString().slice(0, -3) < e10.toString().slice(0, -3)), c5(this, "onSessionUpdateResponse", (e10, t6) => {
      const { id: s8 } = t6, i8 = xi("session_update", s8);
      if (this.events.listenerCount(i8) === 0) throw new Error(`emitting ${i8} without any listeners`);
      isJsonRpcResult(t6) ? this.events.emit(xi("session_update", s8), {}) : isJsonRpcError(t6) && this.events.emit(xi("session_update", s8), { error: t6.error });
    }), c5(this, "onSessionExtendRequest", async (e10, t6) => {
      const { id: s8 } = t6;
      try {
        this.isValidExtend({ topic: e10 }), await this.setExpiry(e10, Ei(J3)), await this.sendResult({ id: s8, topic: e10, result: true, throwOnFailedPublish: true }), this.client.events.emit("session_extend", { id: s8, topic: e10 });
      } catch (i8) {
        await this.sendError({ id: s8, topic: e10, error: i8 }), this.client.logger.error(i8);
      }
    }), c5(this, "onSessionExtendResponse", (e10, t6) => {
      const { id: s8 } = t6, i8 = xi("session_extend", s8);
      if (this.events.listenerCount(i8) === 0) throw new Error(`emitting ${i8} without any listeners`);
      isJsonRpcResult(t6) ? this.events.emit(xi("session_extend", s8), {}) : isJsonRpcError(t6) && this.events.emit(xi("session_extend", s8), { error: t6.error });
    }), c5(this, "onSessionPingRequest", async (e10, t6) => {
      const { id: s8 } = t6;
      try {
        this.isValidPing({ topic: e10 }), await this.sendResult({ id: s8, topic: e10, result: true, throwOnFailedPublish: true }), this.client.events.emit("session_ping", { id: s8, topic: e10 });
      } catch (i8) {
        await this.sendError({ id: s8, topic: e10, error: i8 }), this.client.logger.error(i8);
      }
    }), c5(this, "onSessionPingResponse", (e10, t6) => {
      const { id: s8 } = t6, i8 = xi("session_ping", s8);
      setTimeout(() => {
        if (this.events.listenerCount(i8) === 0) throw new Error(`emitting ${i8} without any listeners 2176`);
        isJsonRpcResult(t6) ? this.events.emit(xi("session_ping", s8), {}) : isJsonRpcError(t6) && this.events.emit(xi("session_ping", s8), { error: t6.error });
      }, 500);
    }), c5(this, "onSessionDeleteRequest", async (e10, t6) => {
      const { id: s8 } = t6;
      try {
        this.isValidDisconnect({ topic: e10, reason: t6.params }), Promise.all([new Promise((i8) => {
          this.client.core.relayer.once(C3.publish, async () => {
            i8(await this.deleteSession({ topic: e10, id: s8 }));
          });
        }), this.sendResult({ id: s8, topic: e10, result: true, throwOnFailedPublish: true }), this.cleanupPendingSentRequestsForTopic({ topic: e10, error: Nt2("USER_DISCONNECTED") })]).catch((i8) => this.client.logger.error(i8));
      } catch (i8) {
        this.client.logger.error(i8);
      }
    }), c5(this, "onSessionRequest", async (e10) => {
      var t6, s8, i8;
      const { topic: r6, payload: o10, attestation: a5, encryptedId: l12, transportType: p5 } = e10, { id: h8, params: u4 } = o10;
      try {
        await this.isValidRequest(v5({ topic: r6 }, u4));
        const d6 = this.client.session.get(r6), w5 = await this.getVerifyContext({ attestationId: a5, hash: kc(JSON.stringify(formatJsonRpcRequest("wc_sessionRequest", u4, h8))), encryptedId: l12, metadata: d6.peer.metadata, transportType: p5 }), m4 = { id: h8, topic: r6, params: u4, verifyContext: w5 };
        await this.setPendingSessionRequest(m4), p5 === Q2.link_mode && (t6 = d6.peer.metadata.redirect) != null && t6.universal && this.client.core.addLinkModeSupportedApp((s8 = d6.peer.metadata.redirect) == null ? void 0 : s8.universal), (i8 = this.client.signConfig) != null && i8.disableRequestQueue ? this.emitSessionRequest(m4) : (this.addSessionRequestToSessionRequestQueue(m4), this.processSessionRequestQueue());
      } catch (d6) {
        await this.sendError({ id: h8, topic: r6, error: d6 }), this.client.logger.error(d6);
      }
    }), c5(this, "onSessionRequestResponse", (e10, t6) => {
      const { id: s8 } = t6, i8 = xi("session_request", s8);
      if (this.events.listenerCount(i8) === 0) throw new Error(`emitting ${i8} without any listeners`);
      isJsonRpcResult(t6) ? this.events.emit(xi("session_request", s8), { result: t6.result }) : isJsonRpcError(t6) && this.events.emit(xi("session_request", s8), { error: t6.error });
    }), c5(this, "onSessionEventRequest", async (e10, t6) => {
      const { id: s8, params: i8 } = t6;
      try {
        const r6 = `${e10}_session_event_${i8.event.name}`, o10 = Ra.get(r6);
        if (o10 && this.isRequestOutOfSync(o10, s8)) {
          this.client.logger.info(`Discarding out of sync request - ${s8}`);
          return;
        }
        this.isValidEmit(v5({ topic: e10 }, i8)), this.client.events.emit("session_event", { id: s8, topic: e10, params: i8 }), Ra.set(r6, s8);
      } catch (r6) {
        await this.sendError({ id: s8, topic: e10, error: r6 }), this.client.logger.error(r6);
      }
    }), c5(this, "onSessionAuthenticateResponse", (e10, t6) => {
      const { id: s8 } = t6;
      this.client.logger.trace({ type: "method", method: "onSessionAuthenticateResponse", topic: e10, payload: t6 }), isJsonRpcResult(t6) ? this.events.emit(xi("session_request", s8), { result: t6.result }) : isJsonRpcError(t6) && this.events.emit(xi("session_request", s8), { error: t6.error });
    }), c5(this, "onSessionAuthenticateRequest", async (e10) => {
      var t6;
      const { topic: s8, payload: i8, attestation: r6, encryptedId: o10, transportType: a5 } = e10;
      try {
        const { requester: l12, authPayload: p5, expiryTimestamp: h8 } = i8.params, u4 = await this.getVerifyContext({ attestationId: r6, hash: kc(JSON.stringify(i8)), encryptedId: o10, metadata: l12.metadata, transportType: a5 }), d6 = { requester: l12, pairingTopic: s8, id: i8.id, authPayload: p5, verifyContext: u4, expiryTimestamp: h8 };
        await this.setAuthRequest(i8.id, { request: d6, pairingTopic: s8, transportType: a5 }), a5 === Q2.link_mode && (t6 = l12.metadata.redirect) != null && t6.universal && this.client.core.addLinkModeSupportedApp(l12.metadata.redirect.universal), this.client.events.emit("session_authenticate", { topic: s8, params: i8.params, id: i8.id, verifyContext: u4 });
      } catch (l12) {
        this.client.logger.error(l12);
        const p5 = i8.params.requester.publicKey, h8 = await this.client.core.crypto.generateKeyPair(), u4 = this.getAppLinkIfEnabled(i8.params.requester.metadata, a5), d6 = { type: Ft2, receiverPublicKey: p5, senderPublicKey: h8 };
        await this.sendError({ id: i8.id, topic: s8, error: l12, encodeOpts: d6, rpcOpts: N10.wc_sessionAuthenticate.autoReject, appLink: u4 });
      }
    }), c5(this, "addSessionRequestToSessionRequestQueue", (e10) => {
      this.sessionRequestQueue.queue.push(e10);
    }), c5(this, "cleanupAfterResponse", (e10) => {
      this.deletePendingSessionRequest(e10.response.id, { message: "fulfilled", code: 0 }), setTimeout(() => {
        this.sessionRequestQueue.state = $2.idle, this.processSessionRequestQueue();
      }, (0, import_time5.toMiliseconds)(this.requestQueueDelay));
    }), c5(this, "cleanupPendingSentRequestsForTopic", ({ topic: e10, error: t6 }) => {
      const s8 = this.client.core.history.pending;
      s8.length > 0 && s8.filter((i8) => i8.topic === e10 && i8.request.method === "wc_sessionRequest").forEach((i8) => {
        const r6 = i8.request.id, o10 = xi("session_request", r6);
        if (this.events.listenerCount(o10) === 0) throw new Error(`emitting ${o10} without any listeners`);
        this.events.emit(xi("session_request", i8.request.id), { error: t6 });
      });
    }), c5(this, "processSessionRequestQueue", () => {
      if (this.sessionRequestQueue.state === $2.active) {
        this.client.logger.info("session request queue is already active.");
        return;
      }
      const e10 = this.sessionRequestQueue.queue[0];
      if (!e10) {
        this.client.logger.info("session request queue is empty.");
        return;
      }
      try {
        this.sessionRequestQueue.state = $2.active, this.emitSessionRequest(e10);
      } catch (t6) {
        this.client.logger.error(t6);
      }
    }), c5(this, "emitSessionRequest", (e10) => {
      this.client.events.emit("session_request", e10);
    }), c5(this, "onPairingCreated", (e10) => {
      if (e10.methods && this.expectedPairingMethodMap.set(e10.topic, e10.methods), e10.active) return;
      const t6 = this.client.proposal.getAll().find((s8) => s8.pairingTopic === e10.topic);
      t6 && this.onSessionProposeRequest({ topic: e10.topic, payload: formatJsonRpcRequest("wc_sessionPropose", b4(v5({}, t6), { requiredNamespaces: t6.requiredNamespaces, optionalNamespaces: t6.optionalNamespaces, relays: t6.relays, proposer: t6.proposer, sessionProperties: t6.sessionProperties, scopedProperties: t6.scopedProperties }), t6.id) });
    }), c5(this, "isValidConnect", async (e10) => {
      if (!ma(e10)) {
        const { message: l12 } = ht2("MISSING_OR_INVALID", `connect() params: ${JSON.stringify(e10)}`);
        throw new Error(l12);
      }
      const { pairingTopic: t6, requiredNamespaces: s8, optionalNamespaces: i8, sessionProperties: r6, scopedProperties: o10, relays: a5 } = e10;
      if (Et2(t6) || await this.isValidPairingTopic(t6), !ga(a5, true)) {
        const { message: l12 } = ht2("MISSING_OR_INVALID", `connect() relays: ${a5}`);
        throw new Error(l12);
      }
      if (!Et2(s8) && Oe2(s8) !== 0) {
        const l12 = "requiredNamespaces are deprecated and are automatically assigned to optionalNamespaces";
        ["fatal", "error", "silent"].includes(this.client.logger.level) ? console.warn(l12) : this.client.logger.warn(l12), this.validateNamespaces(s8, "requiredNamespaces");
      }
      if (!Et2(i8) && Oe2(i8) !== 0 && this.validateNamespaces(i8, "optionalNamespaces"), Et2(r6) || this.validateSessionProps(r6, "sessionProperties"), !Et2(o10)) {
        this.validateSessionProps(o10, "scopedProperties");
        const l12 = Object.keys(s8 || {}).concat(Object.keys(i8 || {}));
        if (!Object.keys(o10).every((p5) => l12.includes(p5))) throw new Error(`Scoped properties must be a subset of required/optional namespaces, received: ${JSON.stringify(o10)}, required/optional namespaces: ${JSON.stringify(l12)}`);
      }
    }), c5(this, "validateNamespaces", (e10, t6) => {
      const s8 = pa(e10, "connect()", t6);
      if (s8) throw new Error(s8.message);
    }), c5(this, "isValidApprove", async (e10) => {
      if (!ma(e10)) throw new Error(ht2("MISSING_OR_INVALID", `approve() params: ${e10}`).message);
      const { id: t6, namespaces: s8, relayProtocol: i8, sessionProperties: r6, scopedProperties: o10 } = e10;
      this.checkRecentlyDeleted(t6), await this.isValidProposalId(t6);
      const a5 = this.client.proposal.get(t6), l12 = Bo2(s8, "approve()");
      if (l12) throw new Error(l12.message);
      const p5 = No2(a5.requiredNamespaces, s8, "approve()");
      if (p5) throw new Error(p5.message);
      if (!nt2(i8, true)) {
        const { message: h8 } = ht2("MISSING_OR_INVALID", `approve() relayProtocol: ${i8}`);
        throw new Error(h8);
      }
      if (Et2(r6) || this.validateSessionProps(r6, "sessionProperties"), !Et2(o10)) {
        this.validateSessionProps(o10, "scopedProperties");
        const h8 = new Set(Object.keys(s8));
        if (!Object.keys(o10).every((u4) => h8.has(u4))) throw new Error(`Scoped properties must be a subset of approved namespaces, received: ${JSON.stringify(o10)}, approved namespaces: ${Array.from(h8).join(", ")}`);
      }
    }), c5(this, "isValidReject", async (e10) => {
      if (!ma(e10)) {
        const { message: i8 } = ht2("MISSING_OR_INVALID", `reject() params: ${e10}`);
        throw new Error(i8);
      }
      const { id: t6, reason: s8 } = e10;
      if (this.checkRecentlyDeleted(t6), await this.isValidProposalId(t6), !wa(s8)) {
        const { message: i8 } = ht2("MISSING_OR_INVALID", `reject() reason: ${JSON.stringify(s8)}`);
        throw new Error(i8);
      }
    }), c5(this, "isValidSessionSettleRequest", (e10) => {
      if (!ma(e10)) {
        const { message: l12 } = ht2("MISSING_OR_INVALID", `onSessionSettleRequest() params: ${e10}`);
        throw new Error(l12);
      }
      const { relay: t6, controller: s8, namespaces: i8, expiry: r6 } = e10;
      if (!Io2(t6)) {
        const { message: l12 } = ht2("MISSING_OR_INVALID", "onSessionSettleRequest() relay protocol should be a string");
        throw new Error(l12);
      }
      const o10 = ha(s8, "onSessionSettleRequest()");
      if (o10) throw new Error(o10.message);
      const a5 = Bo2(i8, "onSessionSettleRequest()");
      if (a5) throw new Error(a5.message);
      if (vi(r6)) {
        const { message: l12 } = ht2("EXPIRED", "onSessionSettleRequest()");
        throw new Error(l12);
      }
    }), c5(this, "isValidUpdate", async (e10) => {
      if (!ma(e10)) {
        const { message: a5 } = ht2("MISSING_OR_INVALID", `update() params: ${e10}`);
        throw new Error(a5);
      }
      const { topic: t6, namespaces: s8 } = e10;
      this.checkRecentlyDeleted(t6), await this.isValidSessionTopic(t6);
      const i8 = this.client.session.get(t6), r6 = Bo2(s8, "update()");
      if (r6) throw new Error(r6.message);
      const o10 = No2(i8.requiredNamespaces, s8, "update()");
      if (o10) throw new Error(o10.message);
    }), c5(this, "isValidExtend", async (e10) => {
      if (!ma(e10)) {
        const { message: s8 } = ht2("MISSING_OR_INVALID", `extend() params: ${e10}`);
        throw new Error(s8);
      }
      const { topic: t6 } = e10;
      this.checkRecentlyDeleted(t6), await this.isValidSessionTopic(t6);
    }), c5(this, "isValidRequest", async (e10) => {
      if (!ma(e10)) {
        const { message: a5 } = ht2("MISSING_OR_INVALID", `request() params: ${e10}`);
        throw new Error(a5);
      }
      const { topic: t6, request: s8, chainId: i8, expiry: r6 } = e10;
      this.checkRecentlyDeleted(t6), await this.isValidSessionTopic(t6);
      const { namespaces: o10 } = this.client.session.get(t6);
      if (!xa(o10, i8)) {
        const { message: a5 } = ht2("MISSING_OR_INVALID", `request() chainId: ${i8}`);
        throw new Error(a5);
      }
      if (!ba(s8)) {
        const { message: a5 } = ht2("MISSING_OR_INVALID", `request() ${JSON.stringify(s8)}`);
        throw new Error(a5);
      }
      if (!Sa(o10, i8, s8.method)) {
        const { message: a5 } = ht2("MISSING_OR_INVALID", `request() method: ${s8.method}`);
        throw new Error(a5);
      }
      if (r6 && !Ia(r6, _e4)) {
        const { message: a5 } = ht2("MISSING_OR_INVALID", `request() expiry: ${r6}. Expiry must be a number (in seconds) between ${_e4.min} and ${_e4.max}`);
        throw new Error(a5);
      }
    }), c5(this, "isValidRespond", async (e10) => {
      var t6;
      if (!ma(e10)) {
        const { message: r6 } = ht2("MISSING_OR_INVALID", `respond() params: ${e10}`);
        throw new Error(r6);
      }
      const { topic: s8, response: i8 } = e10;
      try {
        await this.isValidSessionTopic(s8);
      } catch (r6) {
        throw (t6 = e10?.response) != null && t6.id && this.cleanupAfterResponse(e10), r6;
      }
      if (!Ea(i8)) {
        const { message: r6 } = ht2("MISSING_OR_INVALID", `respond() response: ${JSON.stringify(i8)}`);
        throw new Error(r6);
      }
    }), c5(this, "isValidPing", async (e10) => {
      if (!ma(e10)) {
        const { message: s8 } = ht2("MISSING_OR_INVALID", `ping() params: ${e10}`);
        throw new Error(s8);
      }
      const { topic: t6 } = e10;
      await this.isValidSessionOrPairingTopic(t6);
    }), c5(this, "isValidEmit", async (e10) => {
      if (!ma(e10)) {
        const { message: o10 } = ht2("MISSING_OR_INVALID", `emit() params: ${e10}`);
        throw new Error(o10);
      }
      const { topic: t6, event: s8, chainId: i8 } = e10;
      await this.isValidSessionTopic(t6);
      const { namespaces: r6 } = this.client.session.get(t6);
      if (!xa(r6, i8)) {
        const { message: o10 } = ht2("MISSING_OR_INVALID", `emit() chainId: ${i8}`);
        throw new Error(o10);
      }
      if (!va(s8)) {
        const { message: o10 } = ht2("MISSING_OR_INVALID", `emit() event: ${JSON.stringify(s8)}`);
        throw new Error(o10);
      }
      if (!Oa(r6, i8, s8.name)) {
        const { message: o10 } = ht2("MISSING_OR_INVALID", `emit() event: ${JSON.stringify(s8)}`);
        throw new Error(o10);
      }
    }), c5(this, "isValidDisconnect", async (e10) => {
      if (!ma(e10)) {
        const { message: s8 } = ht2("MISSING_OR_INVALID", `disconnect() params: ${e10}`);
        throw new Error(s8);
      }
      const { topic: t6 } = e10;
      await this.isValidSessionOrPairingTopic(t6);
    }), c5(this, "isValidAuthenticate", (e10) => {
      const { chains: t6, uri: s8, domain: i8, nonce: r6 } = e10;
      if (!Array.isArray(t6) || t6.length === 0) throw new Error("chains is required and must be a non-empty array");
      if (!nt2(s8, false)) throw new Error("uri is required parameter");
      if (!nt2(i8, false)) throw new Error("domain is required parameter");
      if (!nt2(r6, false)) throw new Error("nonce is required parameter");
      if ([...new Set(t6.map((a5) => Ne2(a5).namespace))].length > 1) throw new Error("Multi-namespace requests are not supported. Please request single namespace only.");
      const { namespace: o10 } = Ne2(t6[0]);
      if (o10 !== "eip155") throw new Error("Only eip155 namespace is supported for authenticated sessions. Please use .connect() for non-eip155 chains.");
    }), c5(this, "getVerifyContext", async (e10) => {
      const { attestationId: t6, hash: s8, encryptedId: i8, metadata: r6, transportType: o10 } = e10, a5 = { verified: { verifyUrl: r6.verifyUrl || ue2, validation: "UNKNOWN", origin: r6.url || "" } };
      try {
        if (o10 === Q2.link_mode) {
          const p5 = this.getAppLinkIfEnabled(r6, o10);
          return a5.verified.validation = p5 && new URL(p5).origin === new URL(r6.url).origin ? "VALID" : "INVALID", a5;
        }
        const l12 = await this.client.core.verify.resolve({ attestationId: t6, hash: s8, encryptedId: i8, verifyUrl: r6.verifyUrl });
        l12 && (a5.verified.origin = l12.origin, a5.verified.isScam = l12.isScam, a5.verified.validation = l12.origin === new URL(r6.url).origin ? "VALID" : "INVALID");
      } catch (l12) {
        this.client.logger.warn(l12);
      }
      return this.client.logger.debug(`Verify context: ${JSON.stringify(a5)}`), a5;
    }), c5(this, "validateSessionProps", (e10, t6) => {
      Object.values(e10).forEach((s8, i8) => {
        if (s8 == null) {
          const { message: r6 } = ht2("MISSING_OR_INVALID", `${t6} must contain an existing value for each key. Received: ${s8} for key ${Object.keys(e10)[i8]}`);
          throw new Error(r6);
        }
      });
    }), c5(this, "getPendingAuthRequest", (e10) => {
      const t6 = this.client.auth.requests.get(e10);
      return typeof t6 == "object" ? t6 : void 0;
    }), c5(this, "addToRecentlyDeleted", (e10, t6) => {
      if (this.recentlyDeletedMap.set(e10, t6), this.recentlyDeletedMap.size >= this.recentlyDeletedLimit) {
        let s8 = 0;
        const i8 = this.recentlyDeletedLimit / 2;
        for (const r6 of this.recentlyDeletedMap.keys()) {
          if (s8++ >= i8) break;
          this.recentlyDeletedMap.delete(r6);
        }
      }
    }), c5(this, "checkRecentlyDeleted", (e10) => {
      const t6 = this.recentlyDeletedMap.get(e10);
      if (t6) {
        const { message: s8 } = ht2("MISSING_OR_INVALID", `Record was recently deleted - ${t6}: ${e10}`);
        throw new Error(s8);
      }
    }), c5(this, "isLinkModeEnabled", (e10, t6) => {
      var s8, i8, r6, o10, a5, l12, p5, h8, u4;
      return !e10 || t6 !== Q2.link_mode ? false : ((i8 = (s8 = this.client.metadata) == null ? void 0 : s8.redirect) == null ? void 0 : i8.linkMode) === true && ((o10 = (r6 = this.client.metadata) == null ? void 0 : r6.redirect) == null ? void 0 : o10.universal) !== void 0 && ((l12 = (a5 = this.client.metadata) == null ? void 0 : a5.redirect) == null ? void 0 : l12.universal) !== "" && ((p5 = e10?.redirect) == null ? void 0 : p5.universal) !== void 0 && ((h8 = e10?.redirect) == null ? void 0 : h8.universal) !== "" && ((u4 = e10?.redirect) == null ? void 0 : u4.linkMode) === true && this.client.core.linkModeSupportedApps.includes(e10.redirect.universal) && typeof (global == null ? void 0 : global.Linking) < "u";
    }), c5(this, "getAppLinkIfEnabled", (e10, t6) => {
      var s8;
      return this.isLinkModeEnabled(e10, t6) ? (s8 = e10?.redirect) == null ? void 0 : s8.universal : void 0;
    }), c5(this, "handleLinkModeMessage", ({ url: e10 }) => {
      if (!e10 || !e10.includes("wc_ev") || !e10.includes("topic")) return;
      const t6 = Ai(e10, "topic") || "", s8 = decodeURIComponent(Ai(e10, "wc_ev") || ""), i8 = this.client.session.keys.includes(t6);
      i8 && this.client.session.update(t6, { transportType: Q2.link_mode }), this.client.core.dispatchEnvelope({ topic: t6, message: s8, sessionExists: i8 });
    }), c5(this, "registerLinkModeListeners", async () => {
      var e10;
      if (Ii() || pt() && (e10 = this.client.metadata.redirect) != null && e10.linkMode) {
        const t6 = global == null ? void 0 : global.Linking;
        if (typeof t6 < "u") {
          t6.addEventListener("url", this.handleLinkModeMessage, this.client.name);
          const s8 = await t6.getInitialURL();
          s8 && setTimeout(() => {
            this.handleLinkModeMessage({ url: s8 });
          }, 50);
        }
      }
    }), c5(this, "shouldSetTVF", (e10, t6) => {
      if (!t6 || e10 !== "wc_sessionRequest") return false;
      const { request: s8 } = t6;
      return Object.keys(Ke4).includes(s8.method);
    }), c5(this, "getTVFParams", (e10, t6, s8) => {
      var i8, r6;
      try {
        const o10 = t6.request.method, a5 = this.extractTxHashesFromResult(o10, s8);
        return b4(v5({ correlationId: e10, rpcMethods: [o10], chainId: t6.chainId }, this.isValidContractData(t6.request.params) && { contractAddresses: [(r6 = (i8 = t6.request.params) == null ? void 0 : i8[0]) == null ? void 0 : r6.to] }), { txHashes: a5 });
      } catch (o10) {
        this.client.logger.warn("Error getting TVF params", o10);
      }
      return {};
    }), c5(this, "isValidContractData", (e10) => {
      var t6;
      if (!e10) return false;
      try {
        const s8 = e10?.data || ((t6 = e10?.[0]) == null ? void 0 : t6.data);
        if (!s8.startsWith("0x")) return false;
        const i8 = s8.slice(2);
        return /^[0-9a-fA-F]*$/.test(i8) ? i8.length % 2 === 0 : false;
      } catch {
      }
      return false;
    }), c5(this, "extractTxHashesFromResult", (e10, t6) => {
      try {
        const s8 = Ke4[e10];
        if (typeof t6 == "string") return [t6];
        const i8 = t6[s8.key];
        if (se(i8)) return e10 === "solana_signAllTransactions" ? i8.map((r6) => Ji(r6)) : i8;
        if (typeof i8 == "string") return [i8];
      } catch (s8) {
        this.client.logger.warn("Error extracting tx hashes from result", s8);
      }
      return [];
    });
  }
  async processPendingMessageEvents() {
    try {
      const n11 = this.client.session.keys, e10 = this.client.core.relayer.messages.getWithoutAck(n11);
      for (const [t6, s8] of Object.entries(e10)) for (const i8 of s8) try {
        await this.onProviderMessageEvent({ topic: t6, message: i8, publishedAt: Date.now() });
      } catch {
        this.client.logger.warn(`Error processing pending message event for topic: ${t6}, message: ${i8}`);
      }
    } catch (n11) {
      this.client.logger.warn("processPendingMessageEvents failed", n11);
    }
  }
  isInitialized() {
    if (!this.initialized) {
      const { message: n11 } = ht2("NOT_INITIALIZED", this.name);
      throw new Error(n11);
    }
  }
  async confirmOnlineStateOrThrow() {
    await this.client.core.relayer.confirmOnlineStateOrThrow();
  }
  registerRelayerEvents() {
    this.client.core.relayer.on(C3.message, (n11) => {
      this.onProviderMessageEvent(n11);
    });
  }
  async onRelayMessage(n11) {
    const { topic: e10, message: t6, attestation: s8, transportType: i8 } = n11, { publicKey: r6 } = this.client.auth.authKeys.keys.includes(ce2) ? this.client.auth.authKeys.get(ce2) : { responseTopic: void 0, publicKey: void 0 };
    try {
      const o10 = await this.client.core.crypto.decode(e10, t6, { receiverPublicKey: r6, encoding: i8 === Q2.link_mode ? xe2 : qt2 });
      isJsonRpcRequest(o10) ? (this.client.core.history.set(e10, o10), await this.onRelayEventRequest({ topic: e10, payload: o10, attestation: s8, transportType: i8, encryptedId: kc(t6) })) : isJsonRpcResponse(o10) ? (await this.client.core.history.resolve(o10), await this.onRelayEventResponse({ topic: e10, payload: o10, transportType: i8 }), this.client.core.history.delete(e10, o10.id)) : await this.onRelayEventUnknownPayload({ topic: e10, payload: o10, transportType: i8 }), await this.client.core.relayer.messages.ack(e10, t6);
    } catch (o10) {
      this.client.logger.error(o10);
    }
  }
  registerExpirerEvents() {
    this.client.core.expirer.on(M3.expired, async (n11) => {
      const { topic: e10, id: t6 } = bi(n11.target);
      if (t6 && this.client.pendingRequest.keys.includes(t6)) return await this.deletePendingSessionRequest(t6, ht2("EXPIRED"), true);
      if (t6 && this.client.auth.requests.keys.includes(t6)) return await this.deletePendingAuthRequest(t6, ht2("EXPIRED"), true);
      e10 ? this.client.session.keys.includes(e10) && (await this.deleteSession({ topic: e10, expirerHasDeleted: true }), this.client.events.emit("session_expire", { topic: e10 })) : t6 && (await this.deleteProposal(t6, true), this.client.events.emit("proposal_expire", { id: t6 }));
    });
  }
  registerPairingEvents() {
    this.client.core.pairing.events.on(re2.create, (n11) => this.onPairingCreated(n11)), this.client.core.pairing.events.on(re2.delete, (n11) => {
      this.addToRecentlyDeleted(n11.topic, "pairing");
    });
  }
  isValidPairingTopic(n11) {
    if (!nt2(n11, false)) {
      const { message: e10 } = ht2("MISSING_OR_INVALID", `pairing topic should be a string: ${n11}`);
      throw new Error(e10);
    }
    if (!this.client.core.pairing.pairings.keys.includes(n11)) {
      const { message: e10 } = ht2("NO_MATCHING_KEY", `pairing topic doesn't exist: ${n11}`);
      throw new Error(e10);
    }
    if (vi(this.client.core.pairing.pairings.get(n11).expiry)) {
      const { message: e10 } = ht2("EXPIRED", `pairing topic: ${n11}`);
      throw new Error(e10);
    }
  }
  async isValidSessionTopic(n11) {
    if (!nt2(n11, false)) {
      const { message: e10 } = ht2("MISSING_OR_INVALID", `session topic should be a string: ${n11}`);
      throw new Error(e10);
    }
    if (this.checkRecentlyDeleted(n11), !this.client.session.keys.includes(n11)) {
      const { message: e10 } = ht2("NO_MATCHING_KEY", `session topic doesn't exist: ${n11}`);
      throw new Error(e10);
    }
    if (vi(this.client.session.get(n11).expiry)) {
      await this.deleteSession({ topic: n11 });
      const { message: e10 } = ht2("EXPIRED", `session topic: ${n11}`);
      throw new Error(e10);
    }
    if (!this.client.core.crypto.keychain.has(n11)) {
      const { message: e10 } = ht2("MISSING_OR_INVALID", `session topic does not exist in keychain: ${n11}`);
      throw await this.deleteSession({ topic: n11 }), new Error(e10);
    }
  }
  async isValidSessionOrPairingTopic(n11) {
    if (this.checkRecentlyDeleted(n11), this.client.session.keys.includes(n11)) await this.isValidSessionTopic(n11);
    else if (this.client.core.pairing.pairings.keys.includes(n11)) this.isValidPairingTopic(n11);
    else if (nt2(n11, false)) {
      const { message: e10 } = ht2("NO_MATCHING_KEY", `session or pairing topic doesn't exist: ${n11}`);
      throw new Error(e10);
    } else {
      const { message: e10 } = ht2("MISSING_OR_INVALID", `session or pairing topic should be a string: ${n11}`);
      throw new Error(e10);
    }
  }
  async isValidProposalId(n11) {
    if (!ya(n11)) {
      const { message: e10 } = ht2("MISSING_OR_INVALID", `proposal id should be a number: ${n11}`);
      throw new Error(e10);
    }
    if (!this.client.proposal.keys.includes(n11)) {
      const { message: e10 } = ht2("NO_MATCHING_KEY", `proposal id doesn't exist: ${n11}`);
      throw new Error(e10);
    }
    if (vi(this.client.proposal.get(n11).expiryTimestamp)) {
      await this.deleteProposal(n11);
      const { message: e10 } = ht2("EXPIRED", `proposal id: ${n11}`);
      throw new Error(e10);
    }
  }
};
var Os2 = class extends zi2 {
  constructor(n11, e10) {
    super(n11, e10, pt2, we3), this.core = n11, this.logger = e10;
  }
};
var St4 = class extends zi2 {
  constructor(n11, e10) {
    super(n11, e10, ht3, we3), this.core = n11, this.logger = e10;
  }
};
var bs2 = class extends zi2 {
  constructor(n11, e10) {
    super(n11, e10, ut3, we3, (t6) => t6.id), this.core = n11, this.logger = e10;
  }
};
var As2 = class extends zi2 {
  constructor(n11, e10) {
    super(n11, e10, mt2, ae2, () => ce2), this.core = n11, this.logger = e10;
  }
};
var xs2 = class extends zi2 {
  constructor(n11, e10) {
    super(n11, e10, _t3, ae2), this.core = n11, this.logger = e10;
  }
};
var Cs2 = class extends zi2 {
  constructor(n11, e10) {
    super(n11, e10, Et4, ae2, (t6) => t6.id), this.core = n11, this.logger = e10;
  }
};
var Vs2 = Object.defineProperty;
var Ds2 = (S6, n11, e10) => n11 in S6 ? Vs2(S6, n11, { enumerable: true, configurable: true, writable: true, value: e10 }) : S6[n11] = e10;
var Ge4 = (S6, n11, e10) => Ds2(S6, typeof n11 != "symbol" ? n11 + "" : n11, e10);
var Ls2 = class {
  constructor(n11, e10) {
    this.core = n11, this.logger = e10, Ge4(this, "authKeys"), Ge4(this, "pairingTopics"), Ge4(this, "requests"), this.authKeys = new As2(this.core, this.logger), this.pairingTopics = new xs2(this.core, this.logger), this.requests = new Cs2(this.core, this.logger);
  }
  async init() {
    await this.authKeys.init(), await this.pairingTopics.init(), await this.requests.init();
  }
};
var ks2 = Object.defineProperty;
var Ms2 = (S6, n11, e10) => n11 in S6 ? ks2(S6, n11, { enumerable: true, configurable: true, writable: true, value: e10 }) : S6[n11] = e10;
var E4 = (S6, n11, e10) => Ms2(S6, typeof n11 != "symbol" ? n11 + "" : n11, e10);
var Ee4 = class _Ee extends J {
  constructor(n11) {
    super(n11), E4(this, "protocol", De3), E4(this, "version", Le3), E4(this, "name", me3.name), E4(this, "metadata"), E4(this, "core"), E4(this, "logger"), E4(this, "events", new import_events8.EventEmitter()), E4(this, "engine"), E4(this, "session"), E4(this, "proposal"), E4(this, "pendingRequest"), E4(this, "auth"), E4(this, "signConfig"), E4(this, "on", (t6, s8) => this.events.on(t6, s8)), E4(this, "once", (t6, s8) => this.events.once(t6, s8)), E4(this, "off", (t6, s8) => this.events.off(t6, s8)), E4(this, "removeListener", (t6, s8) => this.events.removeListener(t6, s8)), E4(this, "removeAllListeners", (t6) => this.events.removeAllListeners(t6)), E4(this, "connect", async (t6) => {
      try {
        return await this.engine.connect(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "pair", async (t6) => {
      try {
        return await this.engine.pair(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "approve", async (t6) => {
      try {
        return await this.engine.approve(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "reject", async (t6) => {
      try {
        return await this.engine.reject(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "update", async (t6) => {
      try {
        return await this.engine.update(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "extend", async (t6) => {
      try {
        return await this.engine.extend(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "request", async (t6) => {
      try {
        return await this.engine.request(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "respond", async (t6) => {
      try {
        return await this.engine.respond(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "ping", async (t6) => {
      try {
        return await this.engine.ping(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "emit", async (t6) => {
      try {
        return await this.engine.emit(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "disconnect", async (t6) => {
      try {
        return await this.engine.disconnect(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "find", (t6) => {
      try {
        return this.engine.find(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "getPendingSessionRequests", () => {
      try {
        return this.engine.getPendingSessionRequests();
      } catch (t6) {
        throw this.logger.error(t6.message), t6;
      }
    }), E4(this, "authenticate", async (t6, s8) => {
      try {
        return await this.engine.authenticate(t6, s8);
      } catch (i8) {
        throw this.logger.error(i8.message), i8;
      }
    }), E4(this, "formatAuthMessage", (t6) => {
      try {
        return this.engine.formatAuthMessage(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "approveSessionAuthenticate", async (t6) => {
      try {
        return await this.engine.approveSessionAuthenticate(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), E4(this, "rejectSessionAuthenticate", async (t6) => {
      try {
        return await this.engine.rejectSessionAuthenticate(t6);
      } catch (s8) {
        throw this.logger.error(s8.message), s8;
      }
    }), this.name = n11?.name || me3.name, this.metadata = oi(n11?.metadata), this.signConfig = n11?.signConfig;
    const e10 = typeof n11?.logger < "u" && typeof n11?.logger != "string" ? n11.logger : (0, import_pino2.default)(k2({ level: n11?.logger || me3.logger }));
    this.core = n11?.core || new Xo2(n11), this.logger = E2(e10, this.name), this.session = new St4(this.core, this.logger), this.proposal = new Os2(this.core, this.logger), this.pendingRequest = new bs2(this.core, this.logger), this.engine = new Ns2(this), this.auth = new Ls2(this.core, this.logger);
  }
  static async init(n11) {
    const e10 = new _Ee(n11);
    return await e10.initialize(), e10;
  }
  get context() {
    return y2(this.logger);
  }
  get pairing() {
    return this.core.pairing.pairings;
  }
  async initialize() {
    this.logger.trace("Initialized");
    try {
      await this.core.start(), await this.session.init(), await this.proposal.init(), await this.pendingRequest.init(), await this.auth.init(), await this.engine.init(), this.logger.info("SignClient Initialization Success"), setTimeout(() => {
        this.engine.processRelayMessageCache();
      }, (0, import_time5.toMiliseconds)(import_time5.ONE_SECOND));
    } catch (n11) {
      throw this.logger.info("SignClient Initialization Failure"), this.logger.error(n11.message), n11;
    }
  }
};
var Ks2 = Ee4;

// node_modules/@walletconnect/modal/dist/index.js
init_dist();
var WalletConnectModal = class {
  constructor(config) {
    this.openModal = ModalCtrl.open;
    this.closeModal = ModalCtrl.close;
    this.subscribeModal = ModalCtrl.subscribe;
    this.setTheme = ThemeCtrl.setThemeConfig;
    ThemeCtrl.setThemeConfig(config);
    ConfigCtrl.setConfig(config);
    this.initUi();
  }
  async initUi() {
    if (typeof window !== "undefined") {
      await Promise.resolve().then(() => (init_dist2(), dist_exports));
      const modal = document.createElement("wcm-modal");
      document.body.insertAdjacentElement("beforeend", modal);
      OptionsCtrl.setIsUiLoaded(true);
    }
  }
};
export {
  Ks2 as SignClient,
  WalletConnectModal
};
/*! Bundled license information:

tslib/tslib.es6.js:
  (*! *****************************************************************************
  Copyright (c) Microsoft Corporation.
  
  Permission to use, copy, modify, and/or distribute this software for any
  purpose with or without fee is hereby granted.
  
  THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
  REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
  AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
  INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
  LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
  OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
  PERFORMANCE OF THIS SOFTWARE.
  ***************************************************************************** *)

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/abstract/utils.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/abstract/modular.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/abstract/curve.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/abstract/weierstrass.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/_shortw_utils.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/secp256k1.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/custom-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/property.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/state.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/base.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/event-options.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-all.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-async.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/if-defined.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@walletconnect/relay-auth/dist/index.es.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@walletconnect/utils/dist/index.es.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
