import type { RestrictedMessenger, StateConstraint, ControllerStateChangeEvent, BaseControllerInstance as ControllerInstance } from "@metamask/base-controller";
import { BaseController } from "@metamask/base-controller";
export declare const controllerName = "ComposableController";
export declare const INVALID_CONTROLLER_ERROR = "Invalid controller: controller must have a `messagingSystem` and inherit from `BaseController`.";
/**
 * The narrowest supertype for the composable controller state object.
 */
export type ComposableControllerStateConstraint = {
    [controllerName: string]: StateConstraint;
};
/**
 * The `stateChange` event type for the {@link ComposableControllerMessenger}.
 *
 * @template ComposableControllerState - A type object that maps controller names to their state types.
 */
export type ComposableControllerStateChangeEvent<ComposableControllerState extends ComposableControllerStateConstraint> = ControllerStateChangeEvent<typeof controllerName, ComposableControllerState>;
/**
 * A union type of internal event types available to the {@link ComposableControllerMessenger}.
 *
 * @template ComposableControllerState - A type object that maps controller names to their state types.
 */
export type ComposableControllerEvents<ComposableControllerState extends ComposableControllerStateConstraint> = ComposableControllerStateChangeEvent<ComposableControllerState>;
/**
 * A utility type that extracts controllers from the {@link ComposableControllerState} type,
 * and derives a union type of all of their corresponding `stateChange` events.
 *
 * @template ComposableControllerState - A type object that maps controller names to their state types.
 */
export type ChildControllerStateChangeEvents<ComposableControllerState extends ComposableControllerStateConstraint> = ComposableControllerState extends Record<infer ControllerName extends string, infer ControllerState> ? ControllerState extends StateConstraint ? ControllerStateChangeEvent<ControllerName, ControllerState> : never : never;
/**
 * A union type of external event types available to the {@link ComposableControllerMessenger}.
 *
 * @template ComposableControllerState - A type object that maps controller names to their state types.
 */
export type AllowedEvents<ComposableControllerState extends ComposableControllerStateConstraint> = ChildControllerStateChangeEvents<ComposableControllerState>;
/**
 * The messenger of the {@link ComposableController}.
 *
 * @template ComposableControllerState - A type object that maps controller names to their state types.
 */
export type ComposableControllerMessenger<ComposableControllerState extends ComposableControllerStateConstraint> = RestrictedMessenger<typeof controllerName, never, ComposableControllerEvents<ComposableControllerState> | AllowedEvents<ComposableControllerState>, never, AllowedEvents<ComposableControllerState>['type']>;
/**
 * Controller that composes multiple child controllers and maintains up-to-date composed state.
 *
 * @template ComposableControllerState - A type object containing the names and state types of the child controllers.
 * @template ChildControllersMap - A type object that specifies the child controllers which are used to instantiate the {@link ComposableController}.
 */
export declare class ComposableController<ComposableControllerState extends ComposableControllerStateConstraint, ChildControllersMap extends Record<keyof ComposableControllerState, ControllerInstance>> extends BaseController<typeof controllerName, ComposableControllerState, ComposableControllerMessenger<ComposableControllerState>> {
    #private;
    /**
     * Creates a ComposableController instance.
     *
     * @param options - Initial options used to configure this controller
     * @param options.controllers - An object that contains child controllers keyed by their names.
     * @param options.messenger - A restricted messenger.
     */
    constructor({ controllers, messenger, }: {
        controllers: ChildControllersMap;
        messenger: ComposableControllerMessenger<ComposableControllerState>;
    });
}
export default ComposableController;
//# sourceMappingURL=ComposableController.d.mts.map