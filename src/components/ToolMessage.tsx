import React, { useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import BoltOutlinedIcon from '@mui/icons-material/BoltOutlined';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

interface ToolMessageProps {
  kind: 'tool_call' | 'tool_result';
  content: string;
}

export const ToolMessage: React.FC<ToolMessageProps> = ({ kind, content }) => {
  const [expanded, setExpanded] = useState(false);

  let displayContent = content;
  let toolName = '';
  let toolArgs = '';

  if (kind === 'tool_call') {
    try {
      const data = JSON.parse(content);
      toolName = data.name;
      // Format arguments as a string representation
      if (typeof data.arguments === 'string') {
          toolArgs = data.arguments;
      } else {
          toolArgs = JSON.stringify(data.arguments, null, 2);
      }
      displayContent = `${toolName}(${toolArgs})`;
    } catch (e) {
      // Fallback if parsing fails
      displayContent = content;
    }
  } else {
    // Tool result
    displayContent = content;
  }

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  return (
    <Box
      sx={{
        width: '100%',
        marginBottom: 0.5
      }}
    >
      {/* Bubble Content */}
      <Box
        sx={{
          backgroundColor: 'var(--jp-layout-color2)',
          borderRadius: 2,
          padding: '8px 12px',
          border: '1px solid var(--jp-border-color2)',
          width: '100%',
          position: 'relative',
          paddingRight: '32px', // Space for expand icon
          display: 'flex',
          alignItems: 'flex-start',
          gap: 1.5,
          boxSizing: 'border-box'
        }}
      >
        {/* Icon */}
        <Box
          sx={{
            color: 'var(--jp-ui-font-color2)',
            display: 'flex',
            alignItems: 'center',
            flexShrink: 0,
            marginTop: '2px'
          }}
          title={kind === 'tool_call' ? '工具调用' : '工具结果'}
        >
          {kind === 'tool_call' ? (
            <BuildOutlinedIcon sx={{ fontSize: '1.2em' }} />
          ) : (
            <BoltOutlinedIcon sx={{ fontSize: '1.2em' }} />
          )}
        </Box>

        <Box sx={{ overflow: 'hidden', flex: 1 }}>
            {!expanded ? (
                <Typography
                    variant="body2"
                    sx={{
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    fontFamily: 'monospace',
                    fontSize: '0.9em',
                    lineHeight: 1.5
                    }}
                >
                    {kind === 'tool_call' && toolName ? (
                        <span>
                            <strong>{toolName}</strong>
                            <span style={{ color: 'var(--jp-ui-font-color2)' }}>({toolArgs})</span>
                        </span>
                    ) : (
                        displayContent
                    )}
                </Typography>
            ) : (
                <Typography
                    variant="body2"
                    sx={{
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-all',
                    fontFamily: 'monospace',
                    fontSize: '0.9em',
                    lineHeight: 1.5
                    }}
                >
                    {kind === 'tool_call' && toolName ? (
                            <>
                            <strong>{toolName}</strong>
                            <br />
                            {toolArgs}
                            </>
                    ) : (
                        displayContent
                    )}
                </Typography>
            )}
        </Box>
        
        <IconButton
            size="small"
            onClick={handleExpandClick}
            sx={{
                position: 'absolute',
                right: 2,
                top: 2,
                padding: 0.5,
                color: 'var(--jp-ui-font-color2)'
            }}
        >
            {expanded ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
        </IconButton>
      </Box>
    </Box>
  );
};
