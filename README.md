# readTs
typescriptファイルをブラウザで動的にトランスパイルして実行するスクリプト

## 使い方
readTs.jsをhtmlから読み込むだけでindex.tsが動的にトランスパイルして実行されます  
  
index.htmlとreadTs.jsとindex.tsが同じフォルダにある場合、index.htmlに以下を記述  
```<script defer type="module" src='./readTs.js'></script>```  
  
readTs.jsを配置するフォルダ階層が違う場合はsrcパスを修正してください  
index.htmlとindex.tsは同じフォルダを想定していますが、違う場合はreadTs.jsの最後の行、  
```await readTsFile('./index.ts');```  
のパスを書き換えることで動かすことができます
