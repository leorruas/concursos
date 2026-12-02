// Extrai o texto de um PDF (PDFKit, macOS), uma marcação "=====PAG n" por página.
// Uso: swiftc -O scripts/benchmark/pdf-text.swift -o /tmp/pdf-text && /tmp/pdf-text entrada.pdf saida.txt
import Foundation
import PDFKit
let args = CommandLine.arguments
guard args.count >= 3, let doc = PDFDocument(url: URL(fileURLWithPath: args[1])) else { print("ERRO: não foi possível abrir o PDF"); exit(1) }
var out = ""
for i in 0..<doc.pageCount { out += "\n=====PAG \(i+1)\n" + (doc.page(at: i)?.string ?? "") }
try? out.write(toFile: args[2], atomically: true, encoding: .utf8)
print("paginas", doc.pageCount, "caracteres", out.count)
