/** Kurzer Name eines Anlasses für Verweise. Der Zusatz «für Firmen» steht dort schon im Zusammenhang. */
export const anlassname = (anlass) => anlass.data.kurz.replace(/ für Firmen$/, '');
