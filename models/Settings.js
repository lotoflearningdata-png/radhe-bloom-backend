// backend/models/Settings.js
// Singleton document holding site-wide homepage settings editable from the admin panel.
const mongoose = require('mongoose')

const settingsSchema = new mongoose.Schema({
  // Photo pinned in the homepage Season Special medallion. The season in the
  // hero rotates with the festival calendar; each key keeps its own pin so an
  // image set for one festival is still there when that festival comes round.
  christmasHeroImage: { type: String, default: '' },
  diwaliHeroImage:   { type: String, default: '' },
  navDurgaHeroImage: { type: String, default: '' },
  // Legacy key — the seasonal hero used to be Janmashtami. Kept so an image
  // pinned before the switch isn't lost; migrated on first read below.
  janmashtamiHeroImage: { type: String, default: '' },
}, { timestamps: true })

module.exports = mongoose.model('Settings', settingsSchema)
