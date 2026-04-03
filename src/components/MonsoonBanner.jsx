import { useMonsoon } from '../App';

export default function MonsoonBanner() {
  const { monsoonMode } = useMonsoon();
  if (!monsoonMode) return null;

  return (
    <div className="monsoon-banner" id="monsoon-banner">
      ⚠️ MONSOON MODE ACTIVE — Thresholds lowered (80% → 60%) — 6 crews pre-positioned — 3 flood-prone zones on priority watch
    </div>
  );
}
