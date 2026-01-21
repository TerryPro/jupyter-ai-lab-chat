/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { Token } from '@lumino/coreutils';
import { Signal } from '@lumino/signaling';
import {
  AttachButton,
  CancelButton,
  SaveEditButton,
  SendButton
} from './buttons';
/**
 * The toolbar registry implementation.
 */
export class InputToolbarRegistry {
  constructor() {
    this._items = new Map();
    this._itemsChanged = new Signal(this);
  }
  /**
   * A signal emitting when the items has changed.
   */
  get itemsChanged() {
    return this._itemsChanged;
  }
  /**
   * Get a toolbar item.
   */
  get(name) {
    return this._items.get(name);
  }
  /**
   * Get the list of the visible toolbar items in order.
   */
  getItems() {
    return Array.from(this._items.values())
      .filter(item => !item.hidden)
      .sort((a, b) => a.position - b.position);
  }
  /**
   * Add a toolbar item.
   */
  addItem(name, item) {
    if (!this._items.has(name)) {
      this._items.set(name, item);
      this._itemsChanged.emit();
    } else {
      console.warn(`A chat input toolbar item '${name}' is already registered`);
    }
  }
  /**
   * Hide an element.
   */
  hide(name) {
    const item = this._items.get(name);
    if (item) {
      item.hidden = true;
      this._itemsChanged.emit();
    }
  }
  /**
   * Show an element.
   */
  show(name) {
    const item = this._items.get(name);
    if (item) {
      item.hidden = false;
      this._itemsChanged.emit();
    }
  }
}
(function (InputToolbarRegistry) {
  /**
   * The default toolbar registry if none is provided.
   */
  function defaultToolbarRegistry() {
    const registry = new InputToolbarRegistry();
    // TODO: Re-enable stop button once logic is fully implemented
    // registry.addItem('stop', {
    //   element: StopButton,
    //   position: 90
    // });
    registry.addItem('send', {
      element: SendButton,
      position: 100
    });
    registry.addItem('saveEdit', {
      element: SaveEditButton,
      position: 95
    });
    registry.addItem('attach', {
      element: AttachButton,
      position: 20
    });
    registry.addItem('cancel', {
      element: CancelButton,
      position: 10
    });
    return registry;
  }
  InputToolbarRegistry.defaultToolbarRegistry = defaultToolbarRegistry;
})(InputToolbarRegistry || (InputToolbarRegistry = {}));
/**
 * The token of the factory to create an input toolbar registry.
 */
export const IInputToolbarRegistryFactory = new Token(
  '@jupyter/chat:IInputToolbarRegistryFactory'
);
//# sourceMappingURL=toolbar-registry.js.map
