import { Token } from '@lumino/coreutils';
import { ISignal } from '@lumino/signaling';
import * as React from 'react';
import { IInputModel } from '../../input-model';
import { IChatCommandRegistry } from '../../registers';
import { IChatModel } from '../../model';
/**
 * The toolbar registry interface.
 */
export interface IInputToolbarRegistry {
  /**
   * A signal emitting when the items has changed.
   */
  readonly itemsChanged: ISignal<IInputToolbarRegistry, void>;
  /**
   * Get a toolbar item.
   */
  get(name: string): InputToolbarRegistry.IToolbarItem | undefined;
  /**
   * Get the list of the visible toolbar items in order.
   */
  getItems(): InputToolbarRegistry.IToolbarItem[];
  /**
   * Add a toolbar item.
   */
  addItem(name: string, item: InputToolbarRegistry.IToolbarItem): void;
  /**
   * Hide an element.
   */
  hide(name: string): void;
  /**
   * Show an element.
   */
  show(name: string): void;
}
/**
 * The toolbar registry implementation.
 */
export declare class InputToolbarRegistry implements IInputToolbarRegistry {
  /**
   * A signal emitting when the items has changed.
   */
  get itemsChanged(): ISignal<IInputToolbarRegistry, void>;
  /**
   * Get a toolbar item.
   */
  get(name: string): InputToolbarRegistry.IToolbarItem | undefined;
  /**
   * Get the list of the visible toolbar items in order.
   */
  getItems(): InputToolbarRegistry.IToolbarItem[];
  /**
   * Add a toolbar item.
   */
  addItem(name: string, item: InputToolbarRegistry.IToolbarItem): void;
  /**
   * Hide an element.
   */
  hide(name: string): void;
  /**
   * Show an element.
   */
  show(name: string): void;
  private _items;
  private _itemsChanged;
}
export declare namespace InputToolbarRegistry {
  /**
   * The toolbar item interface.
   */
  interface IToolbarItem {
    /**
     * The react functional component with the button.
     *
     * NOTE:
     * This component must be a TooltippedButton for a good integration in the toolbar.
     */
    element: React.FunctionComponent<IToolbarItemProps>;
    /**
     * The position of the button in the toolbar.
     */
    position: number;
    /**
     * Whether the button is hidden or not.
     */
    hidden?: boolean;
  }
  /**
   * The toolbar item properties, send to the button.
   */
  interface IToolbarItemProps {
    /**
     * The input model of the input component including the button.
     */
    model: IInputModel;
    /**
     * Chat command registry. Should be used by the "Send" button to run
     * `onSubmit()` on all command providers before sending the message.
     */
    chatCommandRegistry?: IChatCommandRegistry;
    /**
     * The chat model. Provides access to messages, writers, and other chat state.
     */
    chatModel?: IChatModel;
    /**
     * Whether the input is in edit mode (editing an existing message).
     * Defaults to false (new message mode).
     */
    edit?: boolean;
  }
  /**
   * The default toolbar registry if none is provided.
   */
  function defaultToolbarRegistry(): InputToolbarRegistry;
}
/**
 * A factory interface for creating a new Input Toolbar Registry
 * for each Chat Panel.
 */
export interface IInputToolbarRegistryFactory {
  /**
   * Create a new input toolbar registry instance.
   */
  create: () => IInputToolbarRegistry;
}
/**
 * The token of the factory to create an input toolbar registry.
 */
export declare const IInputToolbarRegistryFactory: Token<IInputToolbarRegistryFactory>;
