# Robots.txt generator by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/robots-txt-generator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Create a robots.txt file with a crawler group, path rules and an optional sitemap. The demo works entirely in your browser and includes a downloadable result.

![Robots.txt generator with example inputs and output](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20robots-txt-generator) and mention `robots-txt-generator`.

## Try the example

Choose a crawler group. The example uses a narrower Allow path inside the excluded drafts path. Select **Clear path rules** to allow all paths for this group, then edit or remove the sitemap URL. Select **Save TXT** to download the draft.

This simple editor accepts path prefixes starting with a slash and rejects spaces, comments, wildcard patterns and conflicting entries. It does not merge an existing file. Check [Google’s robots.txt documentation](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec) before using the output.

Crawler directives do not protect private content or guarantee deindexing. Review rules before publishing at the site root. The demo never crawls a URL or sends your data to an external service.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/robots-txt-generator/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("*","/drafts/").text.includes("Disallow: /drafts/")); // true
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
