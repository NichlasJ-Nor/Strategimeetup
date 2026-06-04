// =====================================================
// Sprint Strategiarena — Google Apps Script
// Mottar påmeldinger, lagrer i arket, sender bekreftelse
// =====================================================

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Legg til ny rad
    sheet.appendRow([
      new Date(),
      data.navn || "",
      data.tittel || "",
      data.selskap || "",
      data.epost || "",
      (data.sesjoner || []).join(", "),
      data.kommentar || ""
    ]);

    // Send bekreftelse på e-post
    if (data.epost) {
      var sesjonsListe = (data.sesjoner || []).map(function(s){ return "• " + s; }).join("\n");

      var body =
        "Hei " + (data.navn || "") + ",\n\n" +
        "Takk for påmeldingen til Sprint Strategiarena 2026–27.\n\n" +
        "Du er påmeldt:\n" + sesjonsListe + "\n\n" +
        "Vi sender nærmere informasjon — agenda, sted og praktisk — i god tid før hver samling.\n\n" +
        "Har du spørsmål i mellomtiden, svar gjerne direkte på denne e-posten.\n\n" +
        "Med vennlig hilsen,\n" +
        "Marius Henriksen\n" +
        "Partner, Sprint Consulting";

      MailApp.sendEmail({
        to: data.epost,
        subject: "Bekreftelse: Sprint Strategiarena 2026–27",
        body: body,
        replyTo: "marius@sprint.no",
        name: "Sprint Strategiarena"
      });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
