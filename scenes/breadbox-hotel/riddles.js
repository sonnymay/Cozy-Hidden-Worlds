// A trial with five finds. Each one offers a riddle before its plain clue, and
// guests help while the player is looking for it. The other ten finds keep the
// plain clue, so a playtest can compare them. See FUN_TEST.md.
//
// riddle  Points at the place without naming it.
// guests  What someone who knows says. These lines are true before and after
//         breakfast, and they stay easier than the riddle.
// others  Said by everyone else who can talk. It points to a guest who knows.
const breadboxRiddles = {
  yarn: {
    riddle: 'It rolled away from a game and hid under somebody’s snack.',
    others: 'Yarn? Ask the kittens. It is always the kittens.',
    guests: {
      kittens: 'This one is ours! The other rolled past the boat, under the fruit.',
      wash: 'Something soft rolled under the fruit beside us.',
      garden: 'Not under my berries. Try the other fruit.'
    }
  },
  moon: {
    riddle: 'A little bit of night is still up, right beside someone who isn’t.',
    others: 'The moon? Try whoever is still in bed at this hour.',
    guests: {
      fox: 'So bright behind that curtain… five more minutes…',
      bath: 'My neighbour sleeps with the curtain closed. Even at noon!',
      cathead: 'Our sleepiest guest asked for a room with a moon.'
    }
  },
  shell: {
    riddle: 'Someone in the suds dreams of the seaside. It hides where it’s warm and fluffy.',
    others: 'A seashell? Someone here has been in the bath since Monday…',
    guests: {
      bath: 'I can hear the sea! It’s coming from my towels.',
      cathead: 'I sent it up with the fresh bath towels. Oops.',
      wash: 'We folded those bath towels ourselves. One went crunch.'
    }
  },
  roll: {
    riddle: 'The village is waiting for one last bun. It’s lying low, ready to ride.',
    others: 'A honey roll? The raccoon packs all the deliveries.',
    guests: {
      delivery: 'Did I miss one? I never check the bottom crate.',
      chef: 'Baked, buttered and sent to the van!',
      bunnies: 'We waved goodbye to it. It was sitting in the van.'
    }
  },
  butterfly: {
    riddle: 'It has wings but no garden. Its whole world is white and powdery.',
    others: 'A butterfly? Ask the bunnies. They keep sneezing.',
    guests: {
      bunnies: 'Achoo! Something is fluttering in our flour tin!',
      chef: 'I heard tiny wings near the rolling pin.',
      garden: 'Not one of mine. Mine don’t leave flour everywhere.'
    }
  }
};

// Things that cannot talk, and a guest who is asleep, keep their usual reply.
function breadboxHelp(guest, find) {
  const quiet = ['fox', 'bell', 'clock', 'duck', 'jam', 'chick'];
  const hunt = breadboxRiddles[find];
  if (!hunt) return null;
  return hunt.guests[guest] || (quiet.includes(guest) ? null : hunt.others);
}
