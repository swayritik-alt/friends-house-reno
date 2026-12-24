import Foundation
for path in CommandLine.arguments.dropFirst() {
let url=URL(fileURLWithPath:path)
let v=try url.resourceValues(forKeys:[.ubiquitousItemIsUploadedKey,.ubiquitousItemUploadingErrorKey])
print(url.lastPathComponent,v.ubiquitousItemIsUploaded as Any,v.ubiquitousItemUploadingError as Any)
}
