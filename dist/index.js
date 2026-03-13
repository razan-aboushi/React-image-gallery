'use strict';

var jsxRuntime = require('react/jsx-runtime');
var react = require('react');

/******************************************************************************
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
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


var __assign = function() {
    __assign = Object.assign || function __assign(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

var useTouchGestures = function (onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown) {
    var _a = react.useState(null), touchStart = _a[0], setTouchStart = _a[1];
    var _b = react.useState(null), touchEnd = _b[0], setTouchEnd = _b[1];
    var minSwipeDistance = 50;
    var handleTouchStart = react.useCallback(function (e) {
        setTouchEnd(null);
        setTouchStart({ x: e.targetTouches[0].clientX, y: e.targetTouches[0].clientY });
    }, []);
    var handleTouchMove = react.useCallback(function (e) {
        setTouchEnd({ x: e.targetTouches[0].clientX, y: e.targetTouches[0].clientY });
    }, []);
    var handleTouchEnd = react.useCallback(function () {
        if (!touchStart || !touchEnd)
            return;
        var distanceX = touchStart.x - touchEnd.x;
        var distanceY = touchStart.y - touchEnd.y;
        var isLeftSwipe = distanceX > minSwipeDistance;
        var isRightSwipe = distanceX < -minSwipeDistance;
        if (Math.abs(distanceX) > Math.abs(distanceY)) {
            if (isLeftSwipe && onSwipeLeft)
                onSwipeLeft();
            if (isRightSwipe && onSwipeRight)
                onSwipeRight();
        }
        else {
            if (distanceY > minSwipeDistance && onSwipeUp)
                onSwipeUp();
            if (distanceY < -minSwipeDistance && onSwipeDown)
                onSwipeDown();
        }
    }, [touchStart, touchEnd, onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown]);
    return { handleTouchStart: handleTouchStart, handleTouchMove: handleTouchMove, handleTouchEnd: handleTouchEnd };
};

var useZoom = function () {
    var _a = react.useState({ scale: 1, x: 0, y: 0 }), zoomState = _a[0], setZoomState = _a[1];
    var containerRef = react.useRef(null);
    var handleZoomReset = react.useCallback(function () {
        setZoomState({ scale: 1, x: 0, y: 0 });
    }, []);
    var handleWheel = react.useCallback(function (e) {
        var scaleChange = e.deltaY * -5e-3;
        setZoomState(function (prev) {
            var newScale = Math.min(Math.max(1, prev.scale + scaleChange), 4);
            return __assign(__assign({}, prev), { scale: newScale });
        });
    }, []);
    return { zoomState: zoomState, containerRef: containerRef, handleZoomReset: handleZoomReset, handleWheel: handleWheel };
};

function styleInject(css, ref) {
  if ( ref === void 0 ) ref = {};
  var insertAt = ref.insertAt;

  if (typeof document === 'undefined') { return; }

  var head = document.head || document.getElementsByTagName('head')[0];
  var style = document.createElement('style');
  style.type = 'text/css';

  if (insertAt === 'top') {
    if (head.firstChild) {
      head.insertBefore(style, head.firstChild);
    } else {
      head.appendChild(style);
    }
  } else {
    head.appendChild(style);
  }

  if (style.styleSheet) {
    style.styleSheet.cssText = css;
  } else {
    style.appendChild(document.createTextNode(css));
  }
}

var css_248z = ".gallery-modal{align-items:center;display:flex;inset:0;justify-content:center;position:fixed;z-index:9999}.gallery-backdrop{backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);background-color:#000000d9;inset:0;position:absolute}.gallery-content{display:flex;flex-direction:column;height:100%;pointer-events:none;position:relative;width:100%}.gallery-close,.gallery-image-container,.gallery-nav,.gallery-thumbnails{pointer-events:auto}.gallery-image-container{align-items:center;display:flex;flex:1;justify-content:center;overflow:hidden;padding:40px 0;position:relative}.gallery-image{max-height:75vh;max-width:90vw;object-fit:contain;transition:opacity .3s ease,transform .1s ease-out;user-select:none}.gallery-nav{align-items:center;background:#ffffff1a;border:none;border-radius:50%;color:#fff;cursor:pointer;display:flex;font-size:32px;height:50px;justify-content:center;line-height:1;position:absolute;top:50%;transform:translateY(-50%);transition:background .2s,transform .2s;width:50px;z-index:10}.gallery-nav:hover:not(:disabled){background:#ffffff4d;transform:translateY(-50%) scale(1.1)}.gallery-nav:disabled{cursor:not-allowed;opacity:.3}.gallery-nav-prev{left:20px}.gallery-nav-next{right:20px}@media (max-width:768px){.gallery-nav{display:none}}.gallery-close{background:none;border:none;color:#fff;cursor:pointer;font-size:40px;line-height:.5;padding:10px;position:absolute;right:20px;top:20px;z-index:10}.gallery-counter{background:#00000080;border-radius:16px;color:#fff;font-family:sans-serif;font-size:14px;left:20px;letter-spacing:1px;padding:6px 12px;position:absolute;top:25px}.gallery-thumbnails{background:#00000080;display:flex;gap:10px;height:80px;overflow-x:auto;padding:10px 20px;scroll-behavior:smooth}.gallery-thumbnails::-webkit-scrollbar{display:none}.gallery-thumbnails{-ms-overflow-style:none;scrollbar-width:none}.gallery-thumbnail{background:none;border:2px solid #0000;border-radius:4px;cursor:pointer;flex-shrink:0;height:60px;opacity:.5;overflow:hidden;padding:0;transition:all .2s ease;width:80px}.gallery-thumbnail img{height:100%;object-fit:cover;width:100%}.gallery-thumbnail:hover{opacity:.8}.gallery-thumbnail.active{border-color:#fff;opacity:1;transform:scale(1.05)}.gallery-spinner{animation:spin 1s ease-in-out infinite;border:4px solid #ffffff4d;border-radius:50%;border-top-color:#fff;height:40px;position:absolute;width:40px}@keyframes spin{to{transform:rotate(1turn)}}";
styleInject(css_248z);

var Gallery = function (_a) {
    var images = _a.images, isOpen = _a.isOpen, onClose = _a.onClose, _b = _a.initialIndex, initialIndex = _b === void 0 ? 0 : _b, _c = _a.showThumbnails, showThumbnails = _c === void 0 ? true : _c, _d = _a.enableZoom, enableZoom = _d === void 0 ? true : _d, _e = _a.enableSwipe, enableSwipe = _e === void 0 ? true : _e, _f = _a.className, className = _f === void 0 ? '' : _f, _g = _a.infiniteScroll, infiniteScroll = _g === void 0 ? true : _g, _h = _a.centerNavigation, centerNavigation = _h === void 0 ? true : _h, _j = _a.customClasses, customClasses = _j === void 0 ? {} : _j, _k = _a.customIds, customIds = _k === void 0 ? {} : _k, _l = _a.customStyles, customStyles = _l === void 0 ? {} : _l, customCloseButton = _a.customCloseButton, customPrevButton = _a.customPrevButton, customNextButton = _a.customNextButton, customCounter = _a.customCounter, customThumbnail = _a.customThumbnail;
    var _m = react.useState(initialIndex), currentIndex = _m[0], setCurrentIndex = _m[1];
    var _o = react.useState(initialIndex), prevInitialIndex = _o[0], setPrevInitialIndex = _o[1];
    var _p = react.useState(isOpen), prevIsOpen = _p[0], setPrevIsOpen = _p[1];
    var _q = react.useState(true), isImageLoading = _q[0], setIsImageLoading = _q[1];
    if (initialIndex !== prevInitialIndex || (isOpen && !prevIsOpen)) {
        setCurrentIndex(initialIndex);
        setPrevInitialIndex(initialIndex);
        setPrevIsOpen(isOpen);
        setIsImageLoading(true);
    }
    var _r = react.useState(new Set()), loadedImages = _r[0], setLoadedImages = _r[1];
    var modalRef = react.useRef(null);
    var thumbnailsRef = react.useRef(null);
    var _s = useZoom(), zoomState = _s.zoomState, containerRef = _s.containerRef, handleZoomReset = _s.handleZoomReset, handleWheel = _s.handleWheel;
    var navigateImage = react.useCallback(function (direction) {
        setCurrentIndex(function (prevIndex) {
            var newIndex = prevIndex + direction;
            if (infiniteScroll) {
                if (newIndex < 0)
                    return (images === null || images === void 0 ? void 0 : images.length) - 1;
                if (newIndex >= (images === null || images === void 0 ? void 0 : images.length))
                    return 0;
            }
            else {
                if (newIndex < 0 || newIndex >= (images === null || images === void 0 ? void 0 : images.length))
                    return prevIndex;
            }
            return newIndex;
        });
        handleZoomReset();
        setIsImageLoading(true);
    }, [images === null || images === void 0 ? void 0 : images.length, handleZoomReset, infiniteScroll]);
    var _t = useTouchGestures(enableSwipe ? function () { return navigateImage(1); } : undefined, enableSwipe ? function () { return navigateImage(-1); } : undefined, undefined, onClose), handleTouchStart = _t.handleTouchStart, handleTouchMove = _t.handleTouchMove, handleTouchEnd = _t.handleTouchEnd;
    react.useEffect(function () {
        if (showThumbnails && thumbnailsRef.current && isOpen) {
            var activeThumbnail = thumbnailsRef.current.children[currentIndex];
            if (activeThumbnail) {
                activeThumbnail.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'center',
                });
            }
        }
    }, [currentIndex, showThumbnails, isOpen]);
    react.useEffect(function () {
        var preloadIndices = [currentIndex - 1, currentIndex, currentIndex + 1].filter(function (i) { return i >= 0 && i < (images === null || images === void 0 ? void 0 : images.length); });
        preloadIndices.forEach(function (index) {
            var _a;
            if (!loadedImages.has(index)) {
                var img = new Image();
                img.src = ((_a = images === null || images === void 0 ? void 0 : images[index]) === null || _a === void 0 ? void 0 : _a.src) || '';
                img.onload = function () {
                    setLoadedImages(function (prev) { return new Set(prev).add(index); });
                };
            }
        });
    }, [currentIndex, images, loadedImages]);
    react.useEffect(function () {
        var _a;
        if (!isOpen)
            return;
        var handleKeyDown = function (e) {
            switch (e.key) {
                case 'Escape':
                    onClose();
                    break;
                case 'ArrowLeft':
                    navigateImage(-1);
                    break;
                case 'ArrowRight':
                    navigateImage(1);
                    break;
            }
        };
        var handleTab = function (e) {
            if (e.key !== 'Tab' || !modalRef.current)
                return;
            var focusableElements = modalRef.current.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (focusableElements.length === 0)
                return;
            var firstElement = focusableElements[0];
            var lastElement = focusableElements[focusableElements.length - 1];
            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            }
            else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('keydown', handleTab);
        document.body.style.overflow = 'hidden';
        (_a = modalRef.current) === null || _a === void 0 ? void 0 : _a.focus();
        return function () {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('keydown', handleTab);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose, navigateImage]);
    var handleThumbnailClick = react.useCallback(function (index) {
        setCurrentIndex(index);
        setIsImageLoading(true);
        handleZoomReset();
    }, [handleZoomReset]);
    var getClassNames = function (element, defaultClass) {
        return "".concat(defaultClass, " ").concat(customClasses[element] || '').trim();
    };
    var getId = function (element) { return customIds[element]; };
    if (!isOpen || !images || images.length === 0)
        return null;
    var currentImage = images[currentIndex];
    return (jsxRuntime.jsxs("div", { ref: modalRef, tabIndex: -1, id: getId('modal'), className: getClassNames('modal', "gallery-modal ".concat(className)), style: customStyles.modal, role: "dialog", "aria-modal": "true", children: [jsxRuntime.jsx("div", { id: getId('backdrop'), className: getClassNames('backdrop', 'gallery-backdrop'), style: customStyles.backdrop, onClick: onClose }), jsxRuntime.jsxs("div", { id: getId('content'), className: getClassNames('content', 'gallery-content'), style: customStyles.content, children: [customCloseButton || (jsxRuntime.jsx("button", { id: getId('close'), className: getClassNames('close', 'gallery-close'), style: customStyles.close, onClick: onClose, "aria-label": "Close gallery", children: "\u00D7" })), customPrevButton || (jsxRuntime.jsx("button", { id: getId('navPrev'), className: "".concat(getClassNames('navPrev', 'gallery-nav gallery-nav-prev'), " ").concat(centerNavigation ? 'centered' : 'edge'), style: __assign(__assign({}, customStyles.nav), customStyles.navPrev), onClick: function (e) { e.stopPropagation(); navigateImage(-1); }, disabled: !infiniteScroll && currentIndex === 0, "aria-label": "Previous image", children: "\u2039" })), customNextButton || (jsxRuntime.jsx("button", { id: getId('navNext'), className: "".concat(getClassNames('navNext', 'gallery-nav gallery-nav-next'), " ").concat(centerNavigation ? 'centered' : 'edge'), style: __assign(__assign({}, customStyles.nav), customStyles.navNext), onClick: function (e) { e.stopPropagation(); navigateImage(1); }, disabled: !infiniteScroll && currentIndex === images.length - 1, "aria-label": "Next image", children: "\u203A" })), jsxRuntime.jsxs("div", { className: getClassNames('imageContainer', 'gallery-image-container'), style: customStyles.imageContainer, ref: containerRef, onWheel: enableZoom ? handleWheel : undefined, onTouchStart: handleTouchStart, onTouchMove: handleTouchMove, onTouchEnd: handleTouchEnd, children: [isImageLoading && (jsxRuntime.jsx("div", { className: "gallery-spinner", "aria-label": "Loading image" })), jsxRuntime.jsx("img", { id: getId('image'), src: currentImage.src, alt: currentImage.alt || "Image ".concat(currentIndex + 1), onLoad: function () { return setIsImageLoading(false); }, className: getClassNames('image', 'gallery-image'), style: __assign({ transform: "scale(".concat(zoomState.scale, ") translate(").concat(zoomState.x, "px, ").concat(zoomState.y, "px)"), opacity: isImageLoading ? 0 : 1 }, customStyles.image), draggable: false })] }), jsxRuntime.jsx("div", { className: getClassNames('counter', 'gallery-counter'), style: customStyles.counter, children: customCounter
                            ? customCounter(currentIndex + 1, images.length)
                            : "".concat(currentIndex + 1, " / ").concat(images.length) }), showThumbnails && (jsxRuntime.jsx("div", { ref: thumbnailsRef, id: getId('thumbnails'), className: getClassNames('thumbnails', 'gallery-thumbnails'), style: customStyles.thumbnails, children: images.map(function (image, index) {
                            return customThumbnail ? (jsxRuntime.jsx("div", { onClick: function () { return handleThumbnailClick(index); }, children: customThumbnail(image, index, index === currentIndex) }, index)) : (jsxRuntime.jsx("button", { className: "".concat(getClassNames('thumbnail', 'gallery-thumbnail'), " ").concat(index === currentIndex ? getClassNames('thumbnailActive', 'active') : '').trim(), style: __assign(__assign({}, customStyles.thumbnail), (index === currentIndex ? customStyles.thumbnailActive : {})), onClick: function () { return handleThumbnailClick(index); }, "aria-label": "Go to image ".concat(index + 1), children: jsxRuntime.jsx("img", { src: image.thumbnail || image.src, alt: image.alt || "Thumbnail ".concat(index + 1), loading: "lazy" }) }, index));
                        }) }))] })] }));
};

exports.Gallery = Gallery;
exports.useTouchGestures = useTouchGestures;
exports.useZoom = useZoom;
//# sourceMappingURL=index.js.map
