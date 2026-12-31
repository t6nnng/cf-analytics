function load() {
  reset();

  chrome.storage.sync.get(
    [
      "ratingMin",
      "ratingMax",
      "dateMin",
      "dateMax",
      "useRatingMin",
      "useRatingMax",
      "useDateMin",
      "useDateMax",
      "apiKey",
      "apiSecret"
    ],
    data => {
      if (data.ratingMin != null && data.ratingMin !== -1 && data.useRatingMin) {
        $("#ratingMinSpan").text(data.ratingMin);
        $("#ratingMin").val(data.ratingMin);
      }
      if (data.ratingMax != null && data.ratingMax !== -1 && data.useRatingMax) {
        $("#ratingMaxSpan").text(data.ratingMax);
        $("#ratingMax").val(data.ratingMax);
      }
      if (data.dateMin != null && data.dateMin !== -1 && data.useDateMin) {
        $("#dateMinSpan").text(timeToDate(data.dateMin));
        $("#dateMin").val(timeToDate(data.dateMin));
      }
      if (data.dateMax != null && data.dateMax !== -1 && data.useDateMax) {
        $("#dateMaxSpan").text(timeToDate(data.dateMax));
        $("#dateMax").val(timeToDate(data.dateMax));
      }
      if (data.apiKey) {
        $("#apiKeySpan").text("saved");
        $("#apiKey").val(data.apiKey);
      }
      if (data.apiSecret) {
        $("#apiSecretSpan").text("saved");
        $("#apiSecret").val(data.apiSecret);
      }
    }
  );
}

function update() {
  const newRatingMin = $("#ratingMin").val();
  const newRatingMax = $("#ratingMax").val();
  const newDateMin = $("#dateMin").val();
  const newDateMax = $("#dateMax").val();
  const newApiKey = $("#apiKey").val().trim();
  const newApiSecret = $("#apiSecret").val().trim();

  chrome.storage.sync.set({
    ratingMin: newRatingMin,
    ratingMax: newRatingMax,
    dateMin: dateToTime(newDateMin),
    dateMax: dateToTime(newDateMax),
    useRatingMin: newRatingMin != "",
    useRatingMax: newRatingMax != "",
    useDateMin: newDateMin != "",
    useDateMax: newDateMax != "",
    apiKey: newApiKey,
    apiSecret: newApiSecret
  });

  load();
}

function reset(update = false) {
  if (update) {
    chrome.storage.sync.set({
      ratingMin: -1,
      ratingMax: -1,
      dateMin: -1,
      dateMax: -1,
      useRatingMin: false,
      useRatingMax: false,
      useDateMin: false,
      useDateMax: false,
      apiKey: "",
      apiSecret: ""
    });
  }

  $("#ratingMinSpan").text("min");
  $("#ratingMaxSpan").text("max");
  $("#dateMinSpan").text("oldest");
  $("#dateMaxSpan").text("newest");
  $("#apiKeySpan").text("none");
  $("#apiSecretSpan").text("none");
  $("input[type=number], input[type=date], input[type=text], input[type=password]").val("");
}

$(document).ready(function(){
  load();

  $("#update").click(() => {
    update();
  });

  $("#reset").click(() => {
    reset(true);
  });

  $('body').on('click', 'a', function(){
    chrome.tabs.create({url: $(this).attr('href')});
    return false;
  });
});