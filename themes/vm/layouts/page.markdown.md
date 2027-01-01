# {{ .Title }}
{{ if eq .Section "blog" }}
{{ .Date.Format "2006-01-02" }} · {{ site.Params.author.name }} · {{ .Permalink }}
{{ end }}
{{ .RenderShortcodes }}
