import {BlichfeldtViz} from './BlichfeldtViz';
import {CrossingLemmaViz} from './CrossingLemmaViz';
import {EulerGenusViz} from './EulerGenusViz';
import {FareyConeViz} from './FareyConeViz';
import {FordCirclesViz} from './FordCirclesViz';
import {HallDualityViz} from './HallDualityViz';
import {KonigGallaiViz} from './KonigGallaiViz';
import {KuratowskiViz} from './KuratowskiViz';
import {LagrangeGaussViz} from './LagrangeGaussViz';
import {MinkowskiBodyViz} from './MinkowskiBodyViz';
import {MinkowskiFormsViz} from './MinkowskiFormsViz';
import {PickReeveViz} from './PickReeveViz';
import {ThuePackingViz} from './ThuePackingViz';
import {UnimodularBasisViz} from './UnimodularBasisViz';

export function TheoremVisualizer({theoremId}: {theoremId: string}) {
  switch (theoremId) {
    case 'euler_genus_defect':
      return <EulerGenusViz />;
    case 'crossing_lemma_reductions':
      return <CrossingLemmaViz />;
    case 'kuratowski_obstructions':
      return <KuratowskiViz />;
    case 'hall_deficiency_duality':
      return <HallDualityViz />;
    case 'konig_gallai_duality':
      return <KonigGallaiViz />;
    case 'blichfeldt_translation':
      return <BlichfeldtViz />;
    case 'thue_lattice_packing':
      return <ThuePackingViz />;
    case 'minkowski_convex_body':
      return <MinkowskiBodyViz />;
    case 'minkowski_linear_forms':
      return <MinkowskiFormsViz />;
    case 'farey_primitive_cone':
      return <FareyConeViz />;
    case 'ford_circles_tangency':
      return <FordCirclesViz />;
    case 'pick_boundary_obstruction':
      return <PickReeveViz />;
    case 'sl_n_z_equivalence':
      return <UnimodularBasisViz />;
    case 'lagrange_gauss_reduction':
      return <LagrangeGaussViz />;
    default:
      return (
        <div className="p-8 bg-white border border-slate-200 rounded-xl text-center text-sm text-slate-500">
          No interactive figure is available for this topic yet.
        </div>
      );
  }
}
