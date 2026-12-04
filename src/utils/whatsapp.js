import { SITE } from '../data/site';

export const buildWhatsAppUrl = (message) => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.phoneRaw}?text=${encoded}`;
};

export const buildQuickContactMessage = (isEn) => {
  if (isEn) {
    return 'Hello! I would like to get information about SAN Optik or book an appointment. Could you help me?';
  }
  return 'Merhabalar! SAN Optik hakkında bilgi almak veya randevu oluşturmak istiyorum. Yardımcı olabilir misiniz?';
};

export const buildQuickWhatsAppUrl = (isEn) =>
  buildWhatsAppUrl(buildQuickContactMessage(isEn));

export const buildAppointmentMessage = ({ name, phone, date, time, service, note }, isEn) => {
  if (isEn) {
    return `Hello SAN Optik, I would like to book an appointment.\n\nName: ${name}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nService: ${service}${note ? `\nNote: ${note}` : ''}`;
  }
  return `Merhaba SAN Optik, randevu almak istiyorum.\n\nAd Soyad: ${name}\nTelefon: ${phone}\nTarih: ${date}\nSaat: ${time}\nHizmet: ${service}${note ? `\nNot: ${note}` : ''}`;
};

/** Short request from the home page slot picker: the sender's number comes with the message. */
export const buildSlotRequestMessage = ({ dayLabel, time, service }, isEn) => {
  if (isEn) {
    return `Hello SAN Optik, I would like to come in on ${dayLabel} at ${time}.${service ? `\nService: ${service}` : ''}\nCould you confirm?`;
  }
  return `Merhaba SAN Optik, ${dayLabel} saat ${time} için gelmek istiyorum.${service ? `\nHizmet: ${service}` : ''}\nUygun mudur?`;
};

/** Frame quiz result, so the shop knows what to have ready when the visitor comes in. */
export const buildQuizResultMessage = ({ faceShape, frames, usage, style }, isEn) => {
  if (isEn) {
    return `Hello SAN Optik, I took the frame quiz on your website.\n\nFace shape: ${faceShape}\nSuggested frames: ${frames.join(', ')}${usage ? `\nUse: ${usage}` : ''}${style ? `\nStyle: ${style}` : ''}\n\nI would like to try these on in the shop. When would suit you?`;
  }
  return `Merhaba SAN Optik, sitenizdeki çerçeve testini çözdüm.\n\nYüz şeklim: ${faceShape}\nÖnerilen çerçeveler: ${frames.join(', ')}${usage ? `\nKullanım: ${usage}` : ''}${style ? `\nTarz: ${style}` : ''}\n\nBu çerçeveleri mağazada denemek istiyorum. Ne zaman uygun olur?`;
};
