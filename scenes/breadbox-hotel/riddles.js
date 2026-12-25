// A trial with five finds. Each one offers a riddle before its plain clue, and
// guests help while the player is looking for it. The other ten finds keep the
// plain clue, so a playtest can compare them. See FUN_TEST.md.
//
// Keep every line to one short, simple sentence. A tired player or a kid should
// get it at once. If it needs a few seconds of thought, simplify it.
//
// riddle  Points at the place without naming it.
// guests  What someone who knows says, true before and after breakfast.
// others  Said by everyone else who can talk. It points to a guest who knows.
const breadboxRiddles = {
  yarn: {
    riddle: 'It rolled under a snack.',
    others: 'Ask the kittens!',
    guests: {
      kittens: 'It rolled under the fruit!',
      wash: 'Look under our fruit.',
      garden: 'Look by the laundry.'
    }
  },
  moon: {
    riddle: 'It shines by a sleepyhead.',
    others: 'Who is still in bed?',
    guests: {
      fox: 'So bright behind that curtain…',
      bath: 'Look by the curtain next door.',
      cathead: 'Our sleepy guest has it.'
    }
  },
  shell: {
    riddle: 'Someone in the bath misses the sea.',
    others: 'Who is in the bath?',
    guests: {
      bath: 'I hear the sea in my towels!',
      cathead: 'Check the bath towels.',
      wash: 'One bath towel went crunch!'
    }
  },
  roll: {
    riddle: 'It’s ready for a ride.',
    others: 'Ask the raccoon!',
    guests: {
      delivery: 'Is it in my bottom crate?',
      chef: 'It’s in the bread van.',
      bunnies: 'We put it in the van!'
    }
  },
  butterfly: {
    riddle: 'It loves flour.',
    others: 'Ask the bunnies!',
    guests: {
      bunnies: 'Achoo! Check the flour tin!',
      chef: 'Look by the rolling pin.',
      garden: 'Try the kitchen!'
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
