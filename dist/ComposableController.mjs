var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _ComposableController_instances, _ComposableController_updateChildController;
import { BaseController, isBaseController } from "@metamask/base-controller";
export const controllerName = 'ComposableController';
export const INVALID_CONTROLLER_ERROR = 'Invalid controller: controller must have a `messagingSystem` and inherit from `BaseController`.';
/**
 * Controller that composes multiple child controllers and maintains up-to-date composed state.
 *
 * @template ComposableControllerState - A type object containing the names and state types of the child controllers.
 * @template ChildControllersMap - A type object that specifies the child controllers which are used to instantiate the {@link ComposableController}.
 */
export class ComposableController extends BaseController {
    /**
     * Creates a ComposableController instance.
     *
     * @param options - Initial options used to configure this controller
     * @param options.controllers - An object that contains child controllers keyed by their names.
     * @param options.messenger - A restricted messenger.
     */
    constructor({ controllers, messenger, }) {
        if (messenger === undefined) {
            throw new Error(`Messaging system is required`);
        }
        super({
            name: controllerName,
            // This reduce operation intentionally reuses its output object. This provides a significant performance benefit over returning a new object on each iteration.
            metadata: Object.keys(controllers).reduce((metadata, name) => {
                metadata[name] = {
                    persist: true,
                    anonymous: true,
                };
                return metadata;
            }, {}),
            // This reduce operation intentionally reuses its output object. This provides a significant performance benefit over returning a new object on each iteration.
            state: Object.values(controllers).reduce((state, controller) => {
                // Type assertion is necessary for property assignment to a generic type. This does not pollute or widen the type of the asserted variable.
                state[controller.name] =
                    controller.state;
                return state;
            }, {}),
            messenger,
        });
        _ComposableController_instances.add(this);
        Object.values(controllers).forEach((controller) => {
            __classPrivateFieldGet(this, _ComposableController_instances, "m", _ComposableController_updateChildController).call(this, controller);
        });
    }
}
_ComposableController_instances = new WeakSet(), _ComposableController_updateChildController = function _ComposableController_updateChildController(controller) {
    const { name } = controller;
    if (!isBaseController(controller)) {
        try {
            delete this.metadata[name];
            delete this.state[name];
            // eslint-disable-next-line no-empty
        }
        catch (_) { }
        // False negative. `name` is a string type.
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
        throw new Error(`${name} - ${INVALID_CONTROLLER_ERROR}`);
    }
    try {
        this.messagingSystem.subscribe(
        // False negative. `name` is a string type.
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
        `${name}:stateChange`, (childState) => {
            this.update((state) => {
                // Type assertion is necessary for property assignment to a generic type. This does not pollute or widen the type of the asserted variable.
                // @ts-expect-error "Type instantiation is excessively deep"
                state[name] = childState;
            });
        });
    }
    catch (error) {
        // False negative. `name` is a string type.
        // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
        console.error(`${name} - ${String(error)}`);
    }
};
export default ComposableController;
//# sourceMappingURL=ComposableController.mjs.map