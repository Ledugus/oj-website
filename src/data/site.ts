// Facts that are the same in every language. Texts live in src/i18n/.
export const site = {
    release: false, // true = show the program
    name: 'Open Jazz Festival',
    ticketUrl: '', // full https:// address; empty = "Tickets coming soon"
    email_orga: 'kotcertino@gmail.com',
    email_progra: 'programmationoj@gmail.com',
    location: 'Ferme du Biéreau, LLN',
    venueAdress: "Place polyvalente, 1348, Louvain-la-Neuve",
    address: "Passage des Coulonneux, 8, 1348 Louvain-la-Neuve",
    mapUrl: {
        orgaGoogle: "https://maps.app.goo.gl/UGU8iR64HbtanYeC9",
        orgaOpenSM: "https://www.openstreetmap.org/?mlat=50.669264&mlon=4.601236#map=19/50.669264/4.601236&layers=N",
        festGoogle: "https://maps.app.goo.gl/iCUZeaRvjnWB4PBi8",
        festOpenSM: "https://www.openstreetmap.org/?mlat=50.665851&mlon=4.617219#map=19/50.665851/4.617219&layers=N",
    },
    aftermovieId: '', // YouTube video ID, the part after "v="
    socials: [
        { label: 'Instagram', url: 'https://www.instagram.com/openjazzfestival/' },
        { label: 'Facebook', url: 'https://www.facebook.com/openjazzfestival' },
    ],
    partners: [
        { name: 'Partner one', url: 'https://example.com' },
        { name: 'Partner two', url: 'https://example.com' },
        { name: 'Partner three', url: 'https://example.com' },
    ],

};
