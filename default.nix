# Build and install:  nix-env -f . -i    (or: nix-build)
{ pkgs ? import <nixpkgs> { } }:

let
  python = pkgs.python3.withPackages (ps: [ ps.pygobject3 ps.pyenchant ]);
  dicts = "${pkgs.hunspellDicts.en_US}/share/hunspell:${pkgs.hunspellDicts.en_GB-ise}/share/hunspell";
in
pkgs.stdenv.mkDerivation {
  pname = "spell-buddy";
  version = "1.0.0";
  src = pkgs.lib.cleanSource ./.;

  nativeBuildInputs = [
    (pkgs.wrapGAppsHook3 or pkgs.wrapGAppsHook)
    pkgs.gobject-introspection
  ];
  buildInputs = [ pkgs.gtk3 pkgs.at-spi2-core pkgs.gsettings-desktop-schemas ];

  dontBuild = true;
  dontWrapGApps = true;

  # The program's own files stay in its own folder, so that it never clashes
  # with another app that also has an app_voices.py.
  installPhase = ''
    runHook preInstall
    install -Dm644 spell_buddy.py $out/share/spell-buddy/spell_buddy.py
    install -Dm644 app_voices.py $out/share/spell-buddy/app_voices.py
    install -Dm644 LICENSE $out/share/doc/spell-buddy/LICENSE
    install -Dm644 spell-buddy.desktop $out/share/applications/spell-buddy.desktop
    sed -i 's|^Exec=.*|Exec=spell-buddy|' $out/share/applications/spell-buddy.desktop
    runHook postInstall
  '';

  preFixup = ''
    makeWrapper ${python}/bin/python3 $out/bin/spell-buddy \
      "''${gappsWrapperArgs[@]}" \
      --add-flags $out/share/spell-buddy/spell_buddy.py \
      --prefix DICPATH : "${dicts}" \
      --prefix PATH : ${pkgs.lib.makeBinPath [ pkgs.espeak-ng ]}
  '';

  doInstallCheck = true;
  installCheckPhase = ''
    HOME=$TMPDIR $out/bin/spell-buddy --self-test
  '';

  meta = {
    description = "Accessible spelling helper with speech";
    license = pkgs.lib.licenses.agpl3Plus;
    mainProgram = "spell-buddy";
  };
}
