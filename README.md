# Personal Website

My personal website (https://kwk.io), built with [Jekyll](https://jekyllrb.com/)
using the [Uno](https://github.com/daleanthony/Uno) theme. It deploys to
[GitHub Pages](https://pages.github.com/) via the
[pages.yml](.github/workflows/pages.yml) Actions workflow on every push to
`master`.

## Local development

Requires Ruby 3.4 (see [.ruby-version](.ruby-version)):

```sh
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000. After changing gems, commit the updated
`Gemfile.lock`.

## Checks

```sh
JEKYLL_ENV=production bundle exec jekyll build
bundle exec htmlproofer ./_site --disable-external
```

## Custom domain and verified files

- `CNAME` sets the custom domain (`kwk.io`); keep it at the repo root.
- `.well-known/nostr.json` is served for Nostr address verification and is
  kept in the build via `include: [".well-known"]` in
  [_config.yml](_config.yml).
