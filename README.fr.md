# ChatGPT Work Reprise programmée

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Deutsch](README.de.md) · **Français**

[Préversion v1.3.0](https://github.com/da1chan9ha0/chatgpt-work-timed-resume/releases/tag/v1.3.0) · Extension pour Chrome et Edge (Manifest V3)

Programmez l’envoi d’un seul message dans une conversation web ChatGPT. Si le bouton d’envoi est désactivé à l’heure prévue, l’extension conserve le brouillon et vérifie régulièrement si l’envoi est possible. Elle attend le rétablissement normal du quota d’utilisation. Ce projet est indépendant d’OpenAI. Après l’envoi, vérifiez séparément si la tâche Work a repris.

## Fonctionnalités

- Une seule planification active à la fois. Intervalle de vérification de 1 à 30 minutes (1 minute par défaut) et délai maximal de 1 à 48 heures (12 heures par défaut).
- L’extension remplit le message une seule fois. Après un clic sur le bouton d’envoi, elle ne réessaie qu’en cas de nouveau refus explicite lié au quota, si le brouillon et l’historique sont inchangés. Elle s’arrête après un envoi confirmé, en cas de résultat incertain, de modification du brouillon ou de l’historique, ou à l’expiration du délai.
- La planification est enregistrée localement dans le navigateur. L’interface est disponible en sept langues et peut suivre la langue du navigateur ou être réglée manuellement.

## Installation et utilisation

1. Téléchargez et décompressez le fichier ZIP depuis la page de la préversion indiquée ci-dessus.
2. Ouvrez `chrome://extensions/` ou `edge://extensions/`, activez le mode développeur et chargez le dossier décompressé `extension/` qui contient `manifest.json`.
3. Ouvrez la conversation voulue dans un seul onglet et cliquez sur **Utiliser l’onglet actuel**. Vous pouvez aussi coller l’URL de la conversation.
4. Indiquez l’heure locale de début, le message, l’intervalle et le délai maximal. Cliquez sur **Vérifier (sans envoi)** puis sur **Planifier**. Vérifiez que l’état affiche **Planifié**.
5. Laissez le navigateur et l’onglet cible ouverts, et empêchez l’ordinateur et cet onglet de se mettre en veille.

**Démarrer maintenant** déclenche une tentative réelle d’envoi. L’annulation arrête les vérifications suivantes et conserve le brouillon.

## Compatibilité et tests

L’extension fonctionne dans les conversations web. Les conversations locales accessibles uniquement dans Codex sur ordinateur ne sont pas prises en charge. L’envoi peut échouer si le site ne met pas à jour le quota, si l’onglet est mis en veille ou si l’interface change. Les tests hors ligne utilisent des pages simulées. Le rétablissement du quota dans une session Work réelle reste à valider.

[Confidentialité](PRIVACY.md) · [Tests](TESTING.md) · [Licence MIT](LICENSE)
