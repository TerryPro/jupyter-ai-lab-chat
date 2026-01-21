import type { AutocompleteProps as GenericAutocompleteProps } from '@mui/material';
import { IChatCommandRegistry } from '../../registers';
import { IInputModel } from '../../input-model';
type AutocompleteProps = GenericAutocompleteProps<any, any, any, any>;
type UseChatCommandsReturn = {
  autocompleteProps: Omit<AutocompleteProps, 'renderInput'>;
  menu: {
    open: boolean;
    highlighted: boolean;
  };
};
/**
 * A hook which automatically returns the list of command options given the
 * current input and chat command registry.
 *
 * Intended usage: `const chatCommands = useChatCommands(...)`.
 */
export declare function useChatCommands(
  inputModel: IInputModel,
  chatCommandRegistry?: IChatCommandRegistry
): UseChatCommandsReturn;
export {};
