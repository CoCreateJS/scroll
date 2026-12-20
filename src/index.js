import events from "@cocreate/events";

const positions = new WeakMap();
const measurements = new WeakMap();
const delta = 3;

function getScrollState(event, target) {
    let state = measurements.get(event);
    if (state) return state;

    const element = target.nodeType === 9 ? target.scrollingElement : target;
    if (!element) return {};

    const position = element.scrollTop;
    const previous = positions.get(element) ?? position;
    const top = position <= delta;
    const bottom = position + element.clientHeight >= element.scrollHeight - delta;

    state = {
        top,
        bottom,
        middle: !top && !bottom,
        up: position < previous,
        down: position > previous
    };

    positions.set(element, position);
    measurements.set(event, state);
    return state;
}

const predicates = {
    "scroll-up": (event, target) => getScrollState(event, target).up,
    "scroll-down": (event, target) => getScrollState(event, target).down,
    "scroll-top": (event, target) => getScrollState(event, target).top,
    "scroll-middle": (event, target) => getScrollState(event, target).middle,
    "scroll-bottom": (event, target) => getScrollState(event, target).bottom
};

const CoCreateScroll = {
    init() {
        const registrations = { scroll: { events: ["scroll"] } };
        for (const prefix in predicates)
            registrations[prefix] = { events: ["scroll"], callback: predicates[prefix] };
        events.init(registrations);
    }
};

CoCreateScroll.init();

export default CoCreateScroll;
