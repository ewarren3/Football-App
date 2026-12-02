import Parse from "parse";

const gamePointer = (gameId) =>
  Parse.Object.extend("Game").createWithoutData(gameId);

// Returns "nd", "opp", or null if the current user hasn't picked (or isn't logged in)
export const getMyPrediction = async (gameId) => {
  const user = Parse.User.current();
  if (!user) return null;

  const query = new Parse.Query("Prediction");
  query.equalTo("user", user);
  query.equalTo("game", gamePointer(gameId));
  const result = await query.first();
  return result ? result.get("winner") : null;
};

// winner is "nd" or "opp". One pick per user per game, and it can't be changed.
export const submitPrediction = async (gameId, winner) => {
  const user = Parse.User.current();
  if (!user) throw new Error("Log in to make a prediction.");

  if (await getMyPrediction(gameId)) {
    throw new Error("You already made a prediction for this game.");
  }

  const prediction = new Parse.Object("Prediction");
  prediction.set("user", user);
  prediction.set("game", gamePointer(gameId));
  prediction.set("winner", winner);

  // Everyone can read (so percentages can be counted); nobody can edit or delete
  const acl = new Parse.ACL();
  acl.setPublicReadAccess(true);
  acl.setPublicWriteAccess(false);
  prediction.setACL(acl);

  return prediction.save();
};

// Returns { nd: number, opp: number }
export const getPredictionCounts = async (gameId) => {
  const countFor = (winner) => {
    const query = new Parse.Query("Prediction");
    query.equalTo("game", gamePointer(gameId));
    query.equalTo("winner", winner);
    return query.count();
  };

  const [nd, opp] = await Promise.all([countFor("nd"), countFor("opp")]);
  return { nd, opp };
};