// Portions of this file are Copyright 2021 Google LLC, and licensed under GPL2+. See COPYING.

import React, { useContext } from 'react';
import { SingleLayoutComponentId } from '../state/app-state.ts'
import { TabMenu } from 'primereact/tabmenu';
import { ToggleButton } from 'primereact/togglebutton';
import { ModelContext } from './contexts.ts';

export default function PanelSwitcher() {
  const model = useContext(ModelContext);
  if (!model) throw new Error('No model');

  const state = model.state;

  const singleTargets: {id: SingleLayoutComponentId, icon: string, label: string}[] = [
    { id: 'editor', icon: 'pi pi-pencil', label: 'Edit' },
    { id: 'viewer', icon: 'pi pi-box', label: 'View' },
  ];
  if ((state.parameterSet?.parameters?.length ?? 0) > 0) {
    singleTargets.push({ id: 'customizer', icon: 'pi pi-sliders-h', label: 'Customize' });
  }
  const multiTargets = singleTargets;

  return (
    <div className="app-toolbar">
      <div className="app-brand" aria-label="OpenSCAD Playground">
        <span className="app-brand-mark"><i className="pi pi-cube" /></span>
        <span className="app-brand-copy">
          <strong>OpenSCAD</strong>
          <small>Playground</small>
        </span>
      </div>

      <div className="panel-switcher" aria-label="Workspace panels">

        {state.view.layout.mode === 'multi'
          ?   <div className="multi-panel-switcher">
                {multiTargets.map(({icon, label, id}) => 
                  <ToggleButton
                    key={id}
                    checked={(state.view.layout as any)[id]}
                    className="panel-toggle"
                    onLabel={label}
                    offLabel={label}
                    onIcon={icon}
                    offIcon={icon}
                    onChange={e => model.changeMultiVisibility(id, e.value)}
                    />
                  )}
              </div>
          :   <>
                <TabMenu
                  activeIndex={singleTargets.map(t => t.id).indexOf(state.view.layout.focus)}
                  style={{
                    flex: 1,
                  }}
                  model={singleTargets.map(({icon, label, id}) => 
                  ({icon, label, command: () => model.changeSingleVisibility(id)}))} />
              </>
        }
      </div>
    </div>
  );
}
