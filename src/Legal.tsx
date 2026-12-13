import React from 'react';
import { openCookieSettings } from './CookieBanner';

/** Betreiberangaben: Inhaber von MONOCHA (Geschäftsname MONOCHA). */
export const operator = { owner: 'Van Tuy Doan', taxNumber: '64240/16376', street: 'Olgastraße 5', city: '89518 Heidenheim', phone: '0 73 21 – 9 25 10 54', phoneFax: '0 73 21 – 9 25 10 53', email: 'info@thienlongparadies.de' };
const tbd = (v: string) => v || '[wird ergänzt]';

function Contact() {
  return <p>Inh.: {tbd(operator.owner)}<br />Anschrift: {tbd(operator.street && `${operator.street}, ${operator.city}`)}<br /><br />Tel.: {tbd(operator.phone)}<br />Tel. + Fax: {tbd(operator.phoneFax)}<br />E-Mail: {operator.email ? <a href={`mailto:${operator.email}`}>{operator.email}</a> : tbd('')}</p>;
}

export function Impressum() {
  return <article className="legal-page">
    <h1>Impressum</h1>
    <h2>Angaben gemäß § 5 DDG</h2>
    <p><strong>MONOCHA</strong><br />Schloss Arkaden, Karlstraße 12<br />89518 Heidenheim an der Brenz</p>
    <h2>Betreiber</h2>
    <Contact />
    <p>Steuernr.: {tbd(operator.taxNumber)}</p>
    <h2>Haftung für Inhalte</h2>
    <p>Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.</p>
    <h2>Haftung für Links</h2>
    <p>Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.</p>
    <h2>Urheberrecht</h2>
    <p>Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.</p>
    <p>Einige Produktabbildungen auf dieser Website sind KI-generierte Illustrationen und können vom tatsächlichen Produkt abweichen.</p>
    <p><a href="/datenschutz/">Zur Datenschutzerklärung</a></p>
  </article>;
}

export function Datenschutz() {
  return <article className="legal-page">
    <h1>Datenschutzerklärung</h1>
    <h2>Allgemeiner Hinweis und Pflichtinformationen</h2>
    <h3>Benennung der verantwortlichen Stelle</h3>
    <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
    <Contact />
    <p>Die verantwortliche Stelle entscheidet allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z. B. Namen, Kontaktdaten o. Ä.).</p>
    <h3>Widerruf Ihrer Einwilligung zur Datenverarbeitung</h3>
    <p>Nur mit Ihrer ausdrücklichen Einwilligung sind einige Vorgänge der Datenverarbeitung möglich. Ein Widerruf Ihrer bereits erteilten Einwilligung ist jederzeit möglich. Für den Widerruf genügt eine formlose Mitteilung per E-Mail. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.</p>
    <h3>Recht auf Beschwerde bei der zuständigen Aufsichtsbehörde</h3>
    <p>Als Betroffener steht Ihnen im Falle eines datenschutzrechtlichen Verstoßes ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu. Zuständige Aufsichtsbehörde bezüglich datenschutzrechtlicher Fragen ist der Landesdatenschutzbeauftragte des Bundeslandes, in dem sich der Sitz unseres Unternehmens befindet. Der folgende Link stellt eine Liste der Datenschutzbeauftragten sowie deren Kontaktdaten bereit: <a href="https://www.bfdi.bund.de/DE/Infothek/Anschriften_Links/anschriften_links-node.html" target="_blank" rel="noopener noreferrer">bfdi.bund.de</a>.</p>
    <h3>Recht auf Datenübertragbarkeit</h3>
    <p>Ihnen steht das Recht zu, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an Dritte aushändigen zu lassen. Die Bereitstellung erfolgt in einem maschinenlesbaren Format. Sofern Sie die direkte Übertragung der Daten an einen anderen Verantwortlichen verlangen, erfolgt dies nur, soweit es technisch machbar ist.</p>
    <h3>Recht auf Auskunft, Berichtigung, Sperrung, Löschung</h3>
    <p>Sie haben jederzeit im Rahmen der geltenden gesetzlichen Bestimmungen das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, Herkunft der Daten, deren Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten. Diesbezüglich und auch zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit über die im <a href="/impressum/">Impressum</a> aufgeführten Kontaktmöglichkeiten an uns wenden.</p>
    <h3>SSL- bzw. TLS-Verschlüsselung</h3>
    <p>Aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, die Sie an uns als Seitenbetreiber senden, nutzt unsere Website eine SSL- bzw. TLS-Verschlüsselung. Damit sind Daten, die Sie über diese Website übermitteln, für Dritte nicht mitlesbar. Sie erkennen eine verschlüsselte Verbindung an der „https://“ Adresszeile Ihres Browsers und am Schloss-Symbol in der Browserzeile.</p>
    <h3>Server-Log-Dateien</h3>
    <p>In Server-Log-Dateien erhebt und speichert der Provider der Website automatisch Informationen, die Ihr Browser automatisch an uns übermittelt. Dies sind:</p>
    <ul><li>Browsertyp und Browserversion</li><li>Verwendetes Betriebssystem</li><li>Referrer URL</li><li>Hostname des zugreifenden Rechners</li><li>Uhrzeit der Serveranfrage</li><li>IP-Adresse</li></ul>
    <p>Es findet keine Zusammenführung dieser Daten mit anderen Datenquellen statt. Grundlage der Datenverarbeitung bildet Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in der technisch fehlerfreien und sicheren Bereitstellung der Website.</p>
    <h3>Cookies und lokale Speicherung</h3>
    <p>Werbe-Cookies setzen wir nur mit Ihrer Einwilligung (siehe „Google Ads Conversion-Tracking“). Analyse-Cookies setzen wir nicht. Außerdem speichern wir Ihre Auswahl im Cookie-Hinweis im lokalen Speicher Ihres Browsers (localStorage), damit der Hinweis nicht bei jedem Seitenaufruf erneut erscheint. Die Speicherung Ihrer Auswahl ist technisch notwendig und erfolgt auf Grundlage von § 25 Abs. 2 Nr. 2 TDDDG sowie Art. 6 Abs. 1 lit. f DSGVO.</p>
    <p>Mit einem modernen Webbrowser können Sie das Speichern von Daten überwachen, einschränken oder unterbinden. Sie können Ihre Auswahl jederzeit ändern: <button type="button" className="legal-link-button" onClick={openCookieSettings}>Cookie-Einstellungen öffnen</button>.</p>
    <h3>Google Ads Conversion-Tracking</h3>
    <p>Wir werben mit Google Ads, einem Dienst der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Wenn Sie im Cookie-Hinweis „Alle akzeptieren“ wählen, laden wir das Google-Tag. Es misst, ob Besucher, die über eine unserer Anzeigen auf die Website gekommen sind, dort auf einen Link zur Routenplanung klicken. So erkennen wir, welche Anzeigen funktionieren. Ohne Ihre Einwilligung wird das Google-Tag nicht geladen.</p>
    <p>Dabei setzt Google Cookies, deren Namen mit „_gcl_“ beginnen und die in der Regel 90 Tage gespeichert bleiben. An Google übermittelt werden unter anderem Ihre IP-Adresse, die aufgerufene Seite, Angaben zu Browser und Gerät, die Klick-Kennung der Anzeige und der Zeitpunkt des Klicks. Personalisierte Werbung und Remarketing nutzen wir nicht. Eine Verarbeitung durch die Google LLC in den USA ist möglich. Wir erhalten von Google nur zusammengefasste Statistiken.</p>
    <p>Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG. Sie können sie jederzeit mit Wirkung für die Zukunft widerrufen, indem Sie die <button type="button" className="legal-link-button" onClick={openCookieSettings}>Cookie-Einstellungen öffnen</button> und „Nur notwendige“ wählen. Wir senden dann keine Daten mehr an Google Ads und löschen die genannten Cookies. Mehr dazu in der <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Google</a>.</p>
    <h3>Schriftarten</h3>
    <p>Die auf dieser Website verwendeten Schriftarten werden lokal von unserem Server ausgeliefert. Es findet keine Verbindung zu Servern von Google oder anderen Drittanbietern statt.</p>
    <h3>Google Maps</h3>
    <p>Auf unserer Startseite können Sie eine Karte von Google Maps (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland) laden. Die Karte wird erst geladen, wenn Sie im Cookie-Hinweis „Alle akzeptieren“ wählen oder auf „Google Maps laden“ klicken. Dabei werden Daten wie Ihre IP-Adresse an Google übermittelt. Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG.</p>
    <h3>Links zu Google Maps und Instagram</h3>
    <p>Unsere Website enthält Links zu Google Maps (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland) und Instagram (Meta Platforms Ireland Limited, 4 Grand Canal Square, Dublin 2, Irland). Es handelt sich um einfache Links, keine eingebetteten Inhalte. Erst wenn Sie einen solchen Link anklicken, werden Sie auf die Seite des jeweiligen Anbieters weitergeleitet, und es gelten dessen Datenschutzbestimmungen: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google</a>, <a href="https://privacycenter.instagram.com/policy" target="_blank" rel="noopener noreferrer">Instagram</a>.</p>
  </article>;
}
