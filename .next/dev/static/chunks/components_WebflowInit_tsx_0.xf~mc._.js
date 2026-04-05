(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/WebflowInit.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>WebflowInit
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function WebflowInit() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WebflowInit.useEffect": ()=>{
            // Timeout added to ensure DOM nodes are fully rendered by React
            const timeoutId = setTimeout({
                "WebflowInit.useEffect.timeoutId": ()=>{
                    if (("TURBOPACK compile-time value", "object") !== "undefined" && window.Webflow) {
                        window.Webflow.destroy();
                        window.Webflow.ready();
                        window.Webflow.require("ix2")?.init();
                        window.Webflow.require("slider")?.redraw();
                        window.Webflow.require("slider")?.ready();
                    }
                }
            }["WebflowInit.useEffect.timeoutId"], 100);
            return ({
                "WebflowInit.useEffect": ()=>clearTimeout(timeoutId)
            })["WebflowInit.useEffect"];
        }
    }["WebflowInit.useEffect"], [
        pathname
    ]); // Re-initialize whenever the path changes
    return null;
}
_s(WebflowInit, "V/ldUoOTYUs0Cb2F6bbxKSn7KxI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = WebflowInit;
var _c;
__turbopack_context__.k.register(_c, "WebflowInit");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=components_WebflowInit_tsx_0.xf~mc._.js.map