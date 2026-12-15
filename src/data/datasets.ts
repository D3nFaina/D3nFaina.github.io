// Open datasets and supplementary material with a DOI. Add new ones at the top.
// `paper` is the DOI of the article the data belongs to (optional).

export type Dataset = {
  title: string;
  blurb: string;
  doi: string;
  repository: string; // where it is hosted, e.g. 'Zenodo'
  year: number;
  kind: 'Dataset' | 'Supplementary data';
  paper?: string;
};

export const datasets: Dataset[] = [
  {
    title: 'Structured illumination microscopy with extreme ultraviolet pulses',
    blurb: 'Supplementary document and data for structured-illumination microscopy with EUV free-electron-laser pulses (Optica).',
    doi: '10.6084/m9.figshare.c.7254295',
    repository: 'Figshare (Optica Publishing Group)',
    year: 2024,
    kind: 'Supplementary data',
  },
  {
    title: 'Effect of intense X-ray free-electron laser transient gratings on the magnetic domain structure of Tm:YIG',
    blurb: 'Data behind the study of how intense X-ray transient gratings change the magnetic domains of a Tm:YIG garnet film.',
    doi: '10.5281/zenodo.7684943',
    repository: 'Zenodo',
    year: 2023,
    kind: 'Dataset',
  },
  {
    title: 'Three-dimensional coherent diffraction snapshot imaging with EUV free-electron-laser radiation',
    blurb: 'Supplementary document and data for single-shot 3D coherent diffraction imaging with EUV free-electron-laser pulses (Optica).',
    doi: '10.6084/m9.figshare.c.6734211',
    repository: 'Figshare (Optica Publishing Group)',
    year: 2023,
    kind: 'Supplementary data',
  },
];
