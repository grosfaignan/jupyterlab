// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

/**
 * @packageDocumentation
 * @module math-solver
 */

/**
 * Marker interface for the future mathematical solver state.
 *
 * The functional package intentionally contains no JupyterLab integration yet.
 */
export interface IMathSolverState {
  readonly expression: string;
}
