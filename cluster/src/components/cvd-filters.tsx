import { component$ } from '@builder.io/qwik';

// Simulates color vision deficiencies with SVG color matrices.
// Matrices: Machado, Oliveira & Fernandes (2009), "A Physiologically-based Model
// for Simulation of Color Vision Deficiency", severity 1.0. SVG filters work in linear RGB by default, as the model expects.
// This is demo tooling, not part of either cluster.

const MATRICES = {
  protanopia: '0.152286 1.052583 -0.204868 0 0  0.114503 0.786281 0.099216 0 0  -0.003882 -0.048116 1.051998 0 0  0 0 0 1 0',
  deuteranopia: '0.367322 0.860646 -0.227968 0 0  0.280085 0.672501 0.047413 0 0  -0.011820 0.042940 0.968881 0 0  0 0 0 1 0',
  tritanopia: '1.255528 -0.076749 -0.178779 0 0  -0.078411 0.930809 0.147602 0 0  0.004733 0.691367 0.304900 0 0  0 0 0 1 0',
};

export const CvdFilters = component$(() => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <defs>
      {Object.entries(MATRICES).map(([name, values]) => (
        <filter key={name} id={`cvd-${name}`}>
          <feColorMatrix type="matrix" values={values} />
        </filter>
      ))}
    </defs>
  </svg>
));
