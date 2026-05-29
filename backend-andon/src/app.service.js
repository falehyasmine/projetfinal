"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppService = void 0;
var common_1 = require("@nestjs/common");
var AppService = function () {
    var _classDecorators = [(0, common_1.Injectable)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var AppService = _classThis = /** @class */ (function () {
        function AppService_1() {
        }
        AppService_1.prototype.getHello = function () {
            return "<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <title>Andon Backend</title>\n    <style>\n      :root {\n        color-scheme: light;\n        --bg: #f7f9fc;\n        --card: #ffffff;\n        --text: #0f172a;\n        --muted: #475569;\n        --accent: #2563eb;\n      }\n\n      * {\n        box-sizing: border-box;\n      }\n\n      body {\n        margin: 0;\n        min-height: 100vh;\n        display: grid;\n        place-items: center;\n        font-family: Inter, Segoe UI, Roboto, sans-serif;\n        background: radial-gradient(circle at top, #eaf2ff 0%, var(--bg) 45%);\n        color: var(--text);\n      }\n\n      .card {\n        width: min(680px, 92vw);\n        background: var(--card);\n        border-radius: 18px;\n        padding: 2rem;\n        box-shadow: 0 18px 45px rgba(15, 23, 42, 0.1);\n        border: 1px solid #e2e8f0;\n      }\n\n      h1 {\n        margin: 0 0 0.5rem;\n        font-size: clamp(1.6rem, 3vw, 2.2rem);\n      }\n\n      p {\n        margin: 0 0 1rem;\n        color: var(--muted);\n        line-height: 1.6;\n      }\n\n      .badge {\n        display: inline-flex;\n        align-items: center;\n        gap: 0.4rem;\n        padding: 0.35rem 0.75rem;\n        border-radius: 999px;\n        background: #dbeafe;\n        color: #1d4ed8;\n        font-weight: 600;\n        font-size: 0.85rem;\n      }\n\n      a {\n        color: var(--accent);\n        text-decoration: none;\n      }\n\n      a:hover {\n        text-decoration: underline;\n      }\n    </style>\n  </head>\n  <body>\n    <main class=\"card\">\n      <span class=\"badge\">System status: online</span>\n      <h1>Welcome to the Andon Backend</h1>\n      <p>\n        The API is running successfully. You can access the main endpoints at\n        <a href=\"/api/v1\">/api/v1</a>.\n      </p>\n      <p>This landing page is fully in English, as requested.</p>\n    </main>\n  </body>\n</html>";
        };
        return AppService_1;
    }());
    __setFunctionName(_classThis, "AppService");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        AppService = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return AppService = _classThis;
}();
exports.AppService = AppService;
