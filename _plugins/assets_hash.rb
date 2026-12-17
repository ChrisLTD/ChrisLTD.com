# Content hashes let browsers cache assets for a year without manual version bumps.
#
# Runs at priority :highest so the value is available to every layout /
# include that renders after it.

require "digest"

module AssetsHash
  class Generator < Jekyll::Generator
    priority :highest
    safe true

    HASH_SOURCES = ["scss/**/*.scss", "js/**/*.js"].freeze
    HASH_LEN = 8

    def generate(site)
      digest = Digest::SHA1.new
      files_for(site).each { |path| digest.update(File.read(path)) }
      site.config["assets_hash"] = digest.hexdigest[0, HASH_LEN]
    end

    private

    def files_for(site)
      HASH_SOURCES.flat_map { |pattern| Dir.glob(File.join(site.source, pattern)) }.sort
    end
  end
end
