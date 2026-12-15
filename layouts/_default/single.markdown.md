{{- with .Title }}# {{ . }}{{ else }}# Note, {{ dateFormat "Jan 2, 2006" $.Date }}{{ end }}
{{ with .Description }}
> {{ . }}
{{ end }}
URL: {{ .Permalink }}
Date: {{ .Date.Format "2006-01-02" }}
{{- with .Params.tags }}
Tags: {{ delimit . ", " }}
{{- end }}

{{ .RawContent }}
