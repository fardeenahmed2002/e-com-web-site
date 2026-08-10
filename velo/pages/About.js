/* ============================================================
   About.js — About page (Velo page code)
   Renders the team grid from the CMS `Team` collection.
   Falls back to a monogram (initials) avatar until real photos
   are supplied — same visual as the prototype team cards.
   ------------------------------------------------------------
   Required elements (rename in the editor to match):
   #teamRepeater  repeater, one team-card item with:
                   #teamPhoto #teamInitials #teamName
                   #teamRole #teamBio
   ============================================================ */
import wixData from 'wix-data';
import { siteConfig } from 'backend/site-config.jsw';

$w.onReady(async function () {
  const results = await wixData.query(siteConfig.collections.team)
    .ascending('sortOrder')
    .find();

  const data = results.items.map((m) => ({
    _id: m._id,
    name: m.name,
    role: m.role,
    bio: m.bio || '',
    hasPhoto: !!(m.photo && m.photo !== ''),
    photo: (m.photo && m.photo !== '') ? m.photo : '',
    initials: m.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase(),
  }));

  $w('#teamRepeater').data = data;
});

$w('#teamRepeater').onItemReady(($item, itemData) => {
  $item('#teamName').text = itemData.name;
  $item('#teamRole').text = itemData.role;
  $item('#teamBio').text = itemData.bio;

  if (itemData.hasPhoto) {
    $item('#teamPhoto').src = itemData.photo;
    $item('#teamPhoto').alt = itemData.name;
    $item('#teamPhoto').show();
    $item('#teamInitials').hide();
  } else {
    $item('#teamInitials').text = itemData.initials;
    $item('#teamInitials').show();
    $item('#teamPhoto').hide();
  }
});
