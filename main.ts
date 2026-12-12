import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Baccarat Rouge 540, Home Version (10 ml, 20% parfum)
Buy from perfumery suppliers (Perfumer's Apprentice or a local toko bahan parfum): ambroxan, Iso E Super, hedione, ethyl maltol, jasmine absolute, saffron tincture, fir balsam, Atlas cedarwood, oakmoss absolute, perfumer's alcohol 96%.
Concentrate (ml): ambroxan 0.55, Iso E Super 0.45, hedione 0.35, ethyl maltol 10% 0.25, jasmine absolute 10% 0.15, saffron tincture 0.10, fir balsam 0.06, cedarwood 0.05, oakmoss 10% 0.04. Total 2.0 ml.
Order: dissolve ambroxan and ethyl maltol in 2 ml warm alcohol; add Iso E Super and hedione (the amberwood glow); then fir, cedar, oakmoss; jasmine and saffron last so the top stays bright. Top up to 10 ml with alcohol.
Macerate sealed in the dark 3 weeks, shake daily week one: the saffron cotton-candy opening melts into the woody-amber dry-down.
Wear 2 sprays on pulse points, never rub. Store cool and dark; it deepens for months. Original inspired-by blend, not the house formula.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
process.stdout.write(entry);
