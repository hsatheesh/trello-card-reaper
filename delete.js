// Confirmation popup: performs the actual permanent deletion.
(function () {
  "use strict";

  var t = window.TrelloPowerUp.iframe({
    appKey: window.APP_KEY,
    appName: window.APP_NAME,
  });

  var params = new URLSearchParams(window.location.search);
  var cardId = params.get("card");
  var cardName = params.get("name");

  var nameEl = document.getElementById("card-name");
  var errorEl = document.getElementById("error");
  var confirmBtn = document.getElementById("confirm");
  var cancelBtn = document.getElementById("cancel");

  nameEl.textContent = cardName ? '"' + cardName + '"' : "(unnamed card)";

  // Trello REST call, authenticated with the user's authorized token.
  function trelloRequest(method, path, token) {
    var url =
      "https://api.trello.com/1" +
      path +
      "?key=" + encodeURIComponent(window.APP_KEY) +
      "&token=" + encodeURIComponent(token);
    return fetch(url, { method: method }).then(function (res) {
      if (!res.ok) {
        return res.text().then(function (body) {
          throw new Error("Trello API " + res.status + ": " + body);
        });
      }
      return res.json().catch(function () {
        return null;
      });
    });
  }

  cancelBtn.onclick = function () {
    return t.closePopup();
  };

  confirmBtn.onclick = function () {
    confirmBtn.disabled = true;
    confirmBtn.textContent = "Deleting…";

    t.getRestApi()
      .getToken()
      .then(function (token) {
        if (!token) {
          throw new Error("Not authorized — close this popup and try again.");
        }
        // DELETE /1/cards/{id} removes the card entirely —
        // it is NOT archived, so it never appears in the Archive.
        return trelloRequest("DELETE", "/cards/" + cardId, token);
      })
      .then(function () {
        return t.closePopup();
      })
      .catch(function (err) {
        console.error("Card Reaper delete failed:", err);
        errorEl.style.display = "block";
        errorEl.textContent =
          "Delete failed: " + (err && err.message ? err.message : err);
        confirmBtn.disabled = false;
        confirmBtn.textContent = "Yes, delete it";
      });
  };

  t.render(function () {});
})();