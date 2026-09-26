// swift-tools-version: 6.2
import PackageDescription

let package = Package(
  name: "CelaDesign",
  platforms: [.macOS(.v26)],
  products: [.library(name: "CelaDesign", targets: ["CelaDesign"])],
  targets: [.target(name: "CelaDesign", path: "swift/CelaDesign")]
)
