import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import { docco } from 'react-syntax-highlighter/dist/esm/styles/hljs'; // Choose a code style (e.g., docco)


function CodeViewer(props) {

  return (
    <div className="container">
      <SyntaxHighlighter language="javascript"
        style={docco}
        className={"syntax-highlighter"}
        useInlineStyles={true}
        showLineNumbers={false}
        wrapLines={true}
      >
        {props.contentRelatedCode}
      </SyntaxHighlighter>
    </div>
  );
}

export default CodeViewer;
