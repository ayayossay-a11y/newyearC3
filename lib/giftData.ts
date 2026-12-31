// Gift data used by the New Year experience.

export interface GiftData {
  recipientName?: string;
  senderName?: string;
  envelopeImage: string;
  birthdayImage: string;
  message: string;
  musicUrl?: string;
  accentColor?: string;
}

const defaultGift: GiftData = {
  recipientName: "Taima",
  senderName: "",
  envelopeImage: "/images/envelope-aya.png",
  birthdayImage: "/images/birthday-aya.png",
  accentColor: "#fbbf24",
  musicUrl: "",
  message: `Taima hbbty
We have know each other for almost 5 months ana 3aref enhom mesh kter eny asbtlk 7oby w kont 3ayz a2dr asbto aktr w aktr kman bas ana 7abb abd2 sana gdeda m3aky w tkony enti awl 7aga abd2 beha el sana 3mlna shwayt memories 7elwa w mwaqef kter w akeed akeed akeed mesh htkhls l7d hena enti 3arfa tab3an how much u mean to me w ezay ana b3sh2k w ro7y feky w mfesh kalam kfaya ywsfk fa khleny a2sr el mawdo3 anaaaa b7bk w 3ayzk tb2y my girlfriend 3shan nbd2 sana gdeda m3 ba3d 💕💕💕
(Mfesh la)`,
};

export { defaultGift };
export default defaultGift;
