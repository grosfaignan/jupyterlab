// Copyright (c) Jupyter Development Team.
// Distributed under the terms of the Modified BSD License.

/**
 * @packageDocumentation
 * @module math-solver-extension
 */

import type {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';
import { ICommandPalette } from '@jupyterlab/apputils';
import { Widget } from '@lumino/widgets';

const CommandIDs = {
  open: 'math-solver:open'
};

class MathSolverPanel extends Widget {
  constructor() {
    super();
    this.addClass('jp-MathSolverPanel');
    this.title.label = 'Math Solver';
    this.title.closable = true;
    this.node.textContent = 'Math Solver';
  }
}

const plugin: JupyterFrontEndPlugin<void> = {
  id: '@jupyterlab/math-solver-extension:plugin',
  description: 'Provides the initial Math Solver panel and command.',
  autoStart: true,
  optional: [ICommandPalette],
  activate: (app: JupyterFrontEnd, palette: ICommandPalette | null) => {
    const command = CommandIDs.open;

    app.commands.addCommand(command, {
      label: 'Open Math Solver',
      execute: () => {
        const existing = app.shell.widgets('main').find(widget => {
          return widget.id.startsWith('math-solver-');
        });

        if (existing) {
          app.shell.activateById(existing.id);
          return;
        }

        const panel = new MathSolverPanel();
        panel.id = `math-solver-${Date.now()}`;
        app.shell.add(panel, 'main');
        app.shell.activateById(panel.id);
      }
    });

    palette?.addItem({
      command,
      category: 'Math Solver'
    });
  }
};

export default plugin;
