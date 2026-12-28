# Which companies mention it in their job ads?

You need [Node 18](https://nodejs.org) or later. There's no account, no key and nothing else to install.

```
git clone https://github.com/Moranetz/gtm-teardowns
cd gtm-teardowns
node tools/ads.js "zoominfo, apollo.io"
```

It reads the public job feeds of the companies in [boards.txt](boards.txt), and prints each match with the words around it. A search takes under a minute.

| To do this | Add this |
|---|---|
| Save the matches as a spreadsheet, with two columns for you to fill in | `--csv buyers.csv` |
| Leave out companies that name something else in any of their ads | `--never clay` |
| Search your own list of companies | `--boards my-boards.txt` |
| Find out which feed a company uses, so you can add it | `--add "company, another"` |

## Search for the work

A product name finds everyone who has heard of the product. When I searched for Airflow, a tool for moving data around, 76 companies came up. In about half of those ads it sat in a list, after words like "such as" or before "or similar". Those ads are asking for a type of person, and don't tell you much about the company.

Try the words for the job itself, like "maintain our Airflow" or "reconcile job costs by hand". You'll get fewer companies, with more reason to call.

## What it can't see

- It only knows the companies in the list. Mine has 207, picked by hand and mostly US tech. It's useless for contractors: searching for Sage 300 and Procore found nobody.
- It only reads Greenhouse, Ashby and Lever. Plenty of companies post elsewhere.
- It can't tell what a word means. A search for "dictation" returns every ad from one company that has the word in its standard introduction. Read the ads before you count anyone.
- Silence proves nothing. Two companies that never name Clay in their ads are Clay customers.

Run the tests with `node --test tools/ads.test.js`.
