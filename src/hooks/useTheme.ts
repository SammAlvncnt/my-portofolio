/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useThemeContext } from '../context/ThemeContext';

export function useTheme() {
  return useThemeContext();
}
