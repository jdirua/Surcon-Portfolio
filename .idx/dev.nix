{ pkgs, ... }: {
  # To learn more about how to use Nix to configure your environment
  # see: https://developers.google.com/idx/guides/customize-idx-env

  # Which nixpkgs channel to use.
  channel = "stable-24.11"; # or "unstable"

  # Use https://search.nixos.org/packages to find packages
  packages = [
    pkgs.rsync # Added rsync for file synchronization
    pkgs.nodejs_22
    pkgs.nodePackages.postcss
    pkgs.nodePackages.autoprefixer
    pkgs.nodePackages.tailwindcss
  ];

  # Sets environment variables in the workspace
  env = {};
  idx = {
    # Search for the extensions you want on https://open-vsx.org/ and use "publisher.id"
    extensions = [
      "google.gemini-cli-vscode-ide-companion"
      "dbaeumer.vscode-eslint"
      "bradlc.vscode-tailwindcss"
    ];

    workspace = {
      # Runs when a workspace is first created
      onCreate = {
        # The following command is using create-next-app to create a new next app in the folder "new-app"
        # The command will not fail if the folder already exists
        create-next-app = "npx create-next-app new-app --ts --use-npm --tailwind --eslint --app --no-src-dir --import-alias='@/*' 2>/dev/null || true";
        # The following command is moving the content of the new-app folder to the root folder
        # The command will not fail if the folder does not exist
        move-content = "rsync -a --remove-source-files new-app/ . && rm -rf new-app";
        npm-install = "npm install";
      };
      # Runs every time the workspace is (re)started
      onStart = {
      };
    };
    # Enable previews and define a preview for the web server
    previews = {
      enable = true;
      previews = {
        web = {
          command = [ "npm" "run" "dev" "--" "--port" "$PORT" "--hostname" "0.0.0.0" ];
          manager = "web";
        };
      };
    };
  };
}