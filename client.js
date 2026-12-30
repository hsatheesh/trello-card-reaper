// Card Reaper connector: adds a "Delete permanently" button to every card.
(function () {
  "use strict";

  function popupUrl(card) {
    // Resolve relative to this page so it works at the domain root
    // (user.github.io) or under a project path (user.github.io/repo/).
    var url = new URL("delete.html", window.location.href);
    url.searchParams.set("card", card.id);
    url.searchParams.set("name", card.name || "");
    return url.href;
  }

  window.TrelloPowerUp.initialize(
    {
      "card-buttons": function (t) {
        return [
          {
            text: "Delete permanently",
            callback: function (t) {
              // Make sure we have an authorized token first. The first
              // time this runs, Trello shows a one-time consent popup.
              return t
                .getRestApi()
                .isAuthorized()
                .then(function (authorized) {
                  if (!authorized) {
                    return t.getRestApi().authorize({ scope: "write" });
                  }
                })
                .then(function () {
                  return t.card("id", "name");
                })
                .then(function (card) {
                  return t.popup({
                    title: "Delete card permanently?",
                    url: popupUrl(card),
                    height: 210,
                  });
                });
            },
          },
        ];
      },
    },
    {
      appKey: window.APP_KEY,
      appName: window.APP_NAME,
      // appAuthor is only needed for legacy account-bound app keys.
      // appAuthor: "Your Name",
    }
  );
})();